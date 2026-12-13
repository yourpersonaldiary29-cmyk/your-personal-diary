/**
 * "Owner settings" ("/owner-settings"; docs/server-tasks/OWNER-PAGE.md, design A.6): the page of the hosted server's
 * owner, with his cards in this order - "E-mail for password reset" (MailSection), "Website" (SiteSection), "Domain"
 * (DomainSection, added by the Domain card's package) and "Server" (ServerSection). Every menu offers it right after
 * Settings, and the route shows it, only for isOwnerUser (UserProfile.owner, which only the server sets); any other
 * account gets "Page not found" (router.tsx OwnerOnly). Settings keeps a pointer card for him where the Mail card
 * stood (settings/OwnerPointerCard.tsx). The same page on the computer, the web version and the phones (there the app
 * bar says "Owner settings", with no back arrow).
 *
 * The frame - the h1 (PageTitle, focused after an in-app navigation) and the intro - is rendered in every state, so
 * the h1 never unmounts and never takes the focus a second time. The page does NOT swap itself for
 * NeedsConnectionPage as the Backup page does: the owner himself makes the server restart for about a minute
 * ("Restart the server now" in the disk part, the domain key's script); his requests fail meanwhile, and offline mode
 * shows "No connection" after 1.5 s. A swap would unmount every card, and a remounted card has no memory: the disk
 * part announces nothing for the first state it sees, so "done" and the e-mail outcome would never be said.
 *
 * Under the intro:
 *   - offline before the cards were shown once: the inline "This needs a connection" notice with its "Try again"
 *     (NeedsConnection) where the cards would be. No card is mounted, so no read fails; when the connection is back
 *     the cards mount and read;
 *   - otherwise the cards (OwnerCards), and while offline the inline notice above them: once shown, they stay mounted
 *     through a lost connection. `shown` is the page's own state, forgotten when the owner leaves the page.
 *
 * OwnerCards holds every user of the shared owner read ('isMailOwner', settings/useOwnerCard.ts): the page's own
 * decision and each card's gate - one GET /api/server/info and one GET /api/server/settings per visit, shared by the
 * page and its cards (each card then reads its own state). Its states:
 *   - loading: the spinner;
 *   - failed (the info read threw, or the settings read of the hosted server failed): an alert and "Try again", which
 *     moves the focus to the h1 and remounts OwnerCards, so that every user of the read lets go of it and the read is
 *     asked again;
 *   - not the owner now (the server's own answer says no: DIARY_OWNER_ID changed after this profile was read): one
 *     sentence and no card;
 *   - otherwise the cards, each an h2 card as in Settings, each keeping its own gate as a second safeguard (the Mail
 *     card `isMailOwner`; the Website, Domain and Server cards the hosted server's `isServerOwner === true`).
 */
import { useCallback, useEffect, useState } from 'react';
import { NeedsConnection } from '@/components/sync/NeedsConnection';
import { useOfflineNow } from '@/components/sync/hooks';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { PAGE_TITLE_ID, PageTitle } from '@/components/ui/PageTitle';
import { Spinner } from '@/components/ui/Spinner';
import { T } from '@/constants/texts';
import { DomainSection } from './settings/DomainSection';
import { MailSection } from './settings/MailSection';
import { OWT } from './settings/ownerTexts';
import { ServerSection } from './settings/ServerSection';
import { SiteSection } from './settings/SiteSection';
import { useOwnerAccessState } from './settings/useOwnerCard';
import './settings/settings.css';

/** The test id of the paragraph "not the owner now". */
export const OWNER_NOT_OWNER_ID = 'owner-settings-not-owner';

interface OwnerCardsProps {
  /** "Try again" after a failed read: the page remounts this component (a new key), which reads again. */
  onRetry: () => void;
  /** Called once the cards are on screen: from then on they stay mounted through a lost connection. */
  onShown: () => void;
}

/** The page's decision from the shared owner read, and the cards (see the module comment). */
function OwnerCards({ onRetry, onShown }: OwnerCardsProps) {
  const { access, failed } = useOwnerAccessState('isMailOwner', true);
  const readFailed = failed || (access?.info?.mode === 'hosted' && access.settings === null);
  const loading = !readFailed && access === null;
  const notOwnerNow = !readFailed && access !== null && (access.info?.mode !== 'hosted' || access.settings?.isServerOwner !== true);
  const cards = !readFailed && !loading && !notOwnerNow;

  useEffect(() => {
    if (cards) onShown();
  }, [cards, onShown]);

  if (readFailed) {
    return (
      <div className="stack-sm">
        <Alert kind="error">{OWT.loadFailed}</Alert>
        <div>
          <Button variant="secondary" onClick={onRetry}>
            {T.retry}
          </Button>
        </div>
      </div>
    );
  }
  if (loading) return <Spinner />;
  if (notOwnerNow) return <p data-testid={OWNER_NOT_OWNER_ID}>{OWT.notOwnerNow}</p>;
  return (
    <>
      <MailSection />
      <SiteSection />
      <DomainSection />
      <ServerSection />
    </>
  );
}

export default function OwnerSettingsPage() {
  const offlineNow = useOfflineNow();
  /** Bumped by "Try again": OwnerCards gets a new key, so the shared read is forgotten and asked again. */
  const [attempt, setAttempt] = useState(0);
  /** The cards were on screen once during this visit: they stay mounted while offline. */
  const [shown, setShown] = useState(false);

  const onShown = useCallback(() => setShown(true), []);
  const onRetry = useCallback(() => {
    // The button goes with the remount: the focus moves to the page's h1 first, so it is never dropped to <body>.
    document.getElementById(PAGE_TITLE_ID)?.focus();
    setAttempt((n) => n + 1);
  }, []);

  return (
    <div className="settings-page stack">
      <PageTitle title={OWT.title} />
      <p>{OWT.intro}</p>
      {/* Renders nothing unless offline mode runs without a connection. */}
      <NeedsConnection />
      {(!offlineNow || shown) && <OwnerCards key={attempt} onRetry={onRetry} onShown={onShown} />}
    </div>
  );
}
