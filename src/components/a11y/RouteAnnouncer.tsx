/**
 * Announces the page title on navigation and keeps `document.title` in the
 * form "Page - App name" (in the current language). Render it BEFORE the
 * routes so a page's own PageTitle (which also sets document.title) wins when
 * it provides a more specific title.
 *
 * An owner-only page ("Owner settings") is "Page not found" for everyone but
 * the hosted server's owner (`visibleRoute` with isOwnerUser): a non-owner
 * hears and sees only that title. The owner flag can change while the address
 * stays (a /me that answered later, the owner changed on the server): the
 * title follows it, and a title already said for that address is said again
 * with the new one, so a screen reader is not left with the old page's name.
 */
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { findRoute, notFoundTitle, visibleRoute, welcomeTitle } from '@/constants/routes';
import { T } from '@/constants/texts';
import { useAnnouncer } from '@/context/AnnouncerContext';
import { isOwnerUser, useAuth } from '@/context/AuthContext';

/** Formats a page title for document.title ("Page - App name", or the app name alone). */
export function documentTitleFor(pageTitle: string | null | undefined): string {
  const page = (pageTitle ?? '').trim();
  return page ? T.documentTitle(page) : T.appName;
}

export function RouteAnnouncer() {
  const location = useLocation();
  const { status, user } = useAuth();
  const owner = isOwnerUser(user);
  const { announce } = useAnnouncer();
  /** The address of the last navigation and the title said for it (null: nothing was said, the first render). */
  const lastAnnounced = useRef<{ path: string; title: string | null } | null>(null);

  useEffect(() => {
    const pathname = location.pathname;
    const def = visibleRoute(pathname, owner);
    let title = def ? def.title : notFoundTitle();
    if (pathname === '/' && status !== 'authenticated') title = welcomeTitle();
    document.title = documentTitleFor(title);

    // Announce only when the path actually changed (not on the first render).
    const last = lastAnnounced.current;
    if (last === null) {
      lastAnnounced.current = { path: pathname, title: null };
      return;
    }
    if (last.path !== pathname) {
      lastAnnounced.current = { path: pathname, title };
      announce(title, 'polite');
      return;
    }
    // The same address, signed in, and the owner flag decided its owner-only page again: the title said for it
    // ("Page not found", or "Owner settings") is corrected once. A session that ends here says nothing: the route
    // guard leads away, and that page's title is announced.
    if (last.title !== null && last.title !== title && status === 'authenticated' && findRoute(pathname)?.ownerOnly) {
      lastAnnounced.current = { path: pathname, title };
      announce(title, 'polite');
    }
  }, [location.pathname, status, owner, announce]);

  return null;
}
