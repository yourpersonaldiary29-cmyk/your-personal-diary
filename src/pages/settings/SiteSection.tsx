/**
 * "Website" card (docs/server-tasks/SITE-CARD.md, docs/server-tasks/OWNER-PAGE.md B.8): the website of Your Personal
 * Diary, for the hosted server's owner only. Three parts, each an h3 section, in this order: the address written on the
 * website, with a way to change it and to go back to the original address (SiteShown.tsx); where the messages of the
 * website's "Contact us" form arrive, with a way to change that address (SiteContact.tsx); and the files of the site's
 * Downloads page (ServerDownloads.tsx, a part of the Server card until app version 1.3.0; the older apps still show it
 * there). The first two parts read one view (GET /api/server/site/contact), and the answer of an action of either
 * part is that view for both: one change waits for its code at a time, and each part says when the other's waits.
 * The card also opens one change form at a time: while one part's form is open, the other part offers no "Change" and
 * says why in its place (settings.site.otherFormOpen), until that form closes.
 *
 * Where it is: on the "Owner settings" page (src/pages/OwnerSettingsPage.tsx), right after the Mail card, when the
 * owner's profile carries the owner flag (isOwnerUser - a 1.3.0 hosted server); on the Settings page, between the
 * Mail and Server cards, otherwise (an older server or a stale profile). The rule below decides in both places.
 *
 * Who sees it - exactly the Server card's rule (ServerSection.tsx), with no flag and no request of its own:
 *   - `ServerInfo.mode === 'hosted'` and `ServerSettings.isServerOwner === true` (the configured owner,
 *     `DIARY_OWNER_ID`), tested with `=== true`: absent on local and older servers, false for everyone else;
 *   - the read behind the decision is the Mail card's (`useOwnerAccess('isMailOwner')`, shared while mounted), so
 *     the Settings page asks the server's info and settings no more often than before this card existed;
 *   - the routes themselves answer 403 to everyone else, and a 403 of the card's main read hides the card.
 *
 * Under the title: the card's intro and "Open the Downloads page" (the site's page in the UI language, outside the
 * app - the Windows and Mac apps through the shell, with the address to open by hand when that fails), outside the
 * Downloads part.
 *
 * The main read is GET /api/server/site/contact. The part of the address written on the website is shown once a view
 * is there (it has no line of its own for a read that failed or is still running: the contact part says that, once). A
 * 404 (a server from before this card) shows one muted line where the contact part would be, and no part of the
 * address written on the website; any other error shows the error line, with Refresh, until a view arrives again
 * (Refresh, the answer of an action, the second read after a refusal). The Downloads part mounts once that read has
 * answered anything but a 403 - uploads, the owner's most frequent task here, never depend on the contact route - and
 * reads its own list. Refresh reads the view again (announced when it worked), makes the Downloads part read its list
 * again and takes away the result and error lines of the last action of both address parts. Nothing is polled.
 */
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import type { ServerSiteContact } from '@shared/types';
import { isApiClientError, server as serverApi } from '@/api';
import { downloadsPageUrl, openInSystemBrowser } from '@/components/legal/LegalPageLink';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { useAnnouncer } from '@/context/AnnouncerContext';
import { useHostedServer } from '@/context/ConnectionContext';
import { useApi } from '@/hooks/useApi';
import { errorMessage } from '@/utils/errors';
import { isTauri } from '@/utils/platform';
import { withIsolated } from './isolated';
import { ServerDownloads } from './ServerDownloads';
import { SVT } from './serverTexts';
import { SiteContact } from './SiteContact';
import { SiteShown } from './SiteShown';
import { SITE } from './siteTexts';
import { useOwnerAccess } from './useOwnerCard';
import './server-card.css';

export const SITE_OPEN_DOWNLOADS_ID = 'settings-site-open-downloads';
export const SITE_OPEN_ADDRESS_ID = 'settings-site-open-address';

/**
 * "Open the Downloads page": the web UI opens it in a new tab and the phone apps hand it to the system browser by
 * themselves; the Windows and Mac apps ask the shell (their webview would swallow the link), and show the address to
 * open by hand when the shell could not open it (as the "Update needed" screen does, UpdateRequiredPage.tsx).
 */
function DownloadsPageLink() {
  const [showAddress, setShowAddress] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const url = downloadsPageUrl();
  const onOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isTauri()) return;
    event.preventDefault();
    void openInSystemBrowser(url).then((opened) => {
      if (!opened && mounted.current) setShowAddress(true);
    });
  };

  return (
    <div className="stack-sm">
      <div>
        <a id={SITE_OPEN_DOWNLOADS_ID} className="btn btn--secondary" href={url} target="_blank" rel="noopener noreferrer" onClick={onOpen}>
          {SITE.openDownloads}
        </a>
      </div>
      {showAddress && (
        <p id={SITE_OPEN_ADDRESS_ID} className="text-muted" role="status">
          {withIsolated(SITE.openByHand, url)}
        </p>
      )}
    </div>
  );
}

/** The card itself (rendered for the hosted server's owner only; see SiteSection). */
function SiteCard() {
  const { announce } = useAnnouncer();
  const shownTitleId = useId();
  const contactTitleId = useId();
  const titleId = useId();
  const refreshId = useId();
  const [refused, setRefused] = useState(false);
  /** 404: a server from before this card - the contact part says so, the Downloads part is shown. */
  const [older, setOlder] = useState(false);
  /** The main read answered anything but a 403: the Downloads part is mounted from then on. */
  const [answered, setAnswered] = useState(false);
  /** Counts the presses of Refresh: the Downloads part reads its list again with it, and the contact part starts clean. */
  const [refreshCount, setRefreshCount] = useState(0);
  /**
   * The error of the main read (not a 403 or a 404). Kept here, not taken from `useApi`, because a view also arrives
   * through an action's answer and the quiet second read, which `useApi` does not see: each of them takes it away.
   */
  const [readError, setReadError] = useState<string | null>(null);
  const announceRefresh = useRef(false);
  const alive = useRef(true);
  /**
   * Which of the two address parts has its change form open. The card opens one form at a time - the two forms have
   * fields and buttons of the same names, which would sound alike in a screen reader's lists - so while one is open,
   * the other part offers no "Change" and says why in its place.
   */
  const [formsOpen, setFormsOpen] = useState({ shown: false, arrival: false });
  const onShownForm = useCallback((open: boolean) => setFormsOpen((p) => (p.shown === open ? p : { ...p, shown: open })), []);
  const onArrivalForm = useCallback((open: boolean) => setFormsOpen((p) => (p.arrival === open ? p : { ...p, arrival: open })), []);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const load = useApi((signal) => serverApi.site.contact(signal), [], {
    onSuccess: () => {
      setReadError(null);
      setOlder(false);
      setAnswered(true);
      if (announceRefresh.current) announce(SITE.refreshed, 'polite');
      announceRefresh.current = false;
    },
    onError: (e) => {
      const status = isApiClientError(e) ? e.status : null;
      if (status === 403) {
        // Not the owner (or no owner configured, or not HTTPS): the card goes away.
        announceRefresh.current = false;
        setRefused(true);
        return;
      }
      setAnswered(true);
      if (status === 404) {
        setOlder(true);
        // A server without the route answered as expected: the Downloads part was read again.
        if (announceRefresh.current) announce(SITE.refreshed, 'polite');
      } else {
        setReadError(errorMessage(e));
      }
      announceRefresh.current = false;
    },
  });
  const { setData } = load;

  /** Puts a view on screen (an action's answer, the second read): an error of an earlier read no longer holds. */
  const showView = useCallback(
    (fresh: ServerSiteContact) => {
      setReadError(null);
      setData(fresh);
    },
    [setData],
  );

  /** The view again after a refused action, without a spinner: a 403 hides the card, any other failure keeps what is on screen. */
  const reread = useCallback(async (): Promise<ServerSiteContact | null> => {
    try {
      const fresh = await serverApi.site.contact();
      if (!alive.current) return null;
      showView(fresh);
      return fresh;
    } catch (e) {
      if (alive.current && isApiClientError(e) && e.status === 403) setRefused(true);
      return null;
    }
  }, [showView]);

  if (refused) return null;

  const onRefresh = () => {
    announceRefresh.current = true;
    // As `useApi` empties its own error when a read starts.
    setReadError(null);
    setRefreshCount((n) => n + 1);
    void load.reload();
  };

  const view = load.data;
  // Named with its card ("Refresh Website"): the Server card has a Refresh button of its own on the same page.
  const refreshButton = answered ? (
    <Button id={refreshId} aria-labelledby={`${refreshId} ${titleId}`} variant="secondary" loading={load.loading} onClick={onRefresh}>
      {SVT.refresh}
    </Button>
  ) : undefined;

  return (
    <Card title={<span id={titleId}>{SITE.title}</span>} className="server-card site-card" actions={refreshButton}>
      <div className="stack">
        <p>{SITE.intro}</p>
        <DownloadsPageLink />

        {view && !older && (
          <section aria-labelledby={shownTitleId} className="stack-sm">
            <h3 id={shownTitleId}>{SITE.shownTitle}</h3>
            <SiteShown view={view} onView={showView} reread={reread} refreshed={refreshCount} otherFormOpen={formsOpen.arrival} onFormOpen={onShownForm} />
          </section>
        )}

        <section aria-labelledby={contactTitleId} className="stack-sm">
          <h3 id={contactTitleId}>{SITE.contactTitle}</h3>
          {older ? (
            <p className="text-muted">{SITE.olderServer}</p>
          ) : view ? (
            <>
              {/* A failed Refresh keeps the view on screen, with the error above it until a view arrives again. */}
              {readError && <Alert kind="error">{readError}</Alert>}
              <SiteContact view={view} onView={showView} reread={reread} refreshed={refreshCount} otherFormOpen={formsOpen.shown} onFormOpen={onArrivalForm} />
            </>
          ) : readError ? (
            <Alert kind="error">{readError}</Alert>
          ) : (
            <Spinner />
          )}
        </section>

        {answered && <ServerDownloads refresh={refreshCount} />}
      </div>
    </Card>
  );
}

/**
 * The "Website" card, or nothing: rendered only when this UI talks to the hosted server and the server says the
 * signed-in account is its owner (`isServerOwner === true`; see the module comment).
 */
export function SiteSection() {
  const hosted = useHostedServer();
  const access = useOwnerAccess('isMailOwner', hosted);
  const allowed = hosted && access?.info?.mode === 'hosted' && access.settings?.isServerOwner === true;
  if (!allowed) return null;
  return <SiteCard />;
}
