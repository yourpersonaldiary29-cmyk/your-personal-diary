/**
 * Route table: path patterns, page titles (in the current language) and
 * whether a session is required. Used by the router (guards), the
 * RouteAnnouncer (document.title + announcement), the navigation bar and by
 * pages that want to build links. An owner-only route ("Owner settings") is
 * unknown to everyone but the hosted server's owner: the title and the
 * announcement read it through `visibleRoute`.
 */
import { matchPath } from 'react-router-dom';
import type { NavItem } from '@shared/constants';
import { subscribe, tr } from '@/i18n/runtime';

export interface RouteDef {
  /** react-router path pattern, e.g. "/entry/:id". */
  path: string;
  /** Catalogue key of the page title ('shell.route.*'). */
  titleKey: string;
  /** Page title in the current language (used for document.title and the route announcement). */
  readonly title: string;
  /** Redirect to /login when there is no session. */
  requiresAuth: boolean;
  /**
   * Shown only to the hosted server's owner (isOwnerUser); for everyone else the route counts as unknown
   * (`visibleRoute`: "Page not found" in the title, the announcement and the phone's app bar).
   */
  ownerOnly?: boolean;
}

export const PATHS = {
  home: '/',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  newEntry: '/new',
  entry: (id: number | string) => `/entry/${id}`,
  editEntry: (id: number | string) => `/entry/${id}/edit`,
  diary: '/diary',
  day: (date: string) => `/day/${date}`,
  calendar: '/calendar',
  habits: '/habits',
  insights: '/insights',
  stats: '/stats',
  search: '/search',
  backup: '/backup',
  settings: '/settings',
  /**
   * The "Owner settings" page of the hosted server's owner (the Mail, Website, Domain and Server cards). Not
   * "/settings/owner": everything under "/settings/" belongs to Settings in both menus (the NavBar link of Settings has
   * no `end`, and `navSectionOf` maps it there), which would mark Settings as the current page.
   */
  ownerSettings: '/owner-settings',
} as const;

function route(path: string, titleKey: string, requiresAuth: boolean, ownerOnly = false): RouteDef {
  const def: RouteDef = {
    path,
    titleKey,
    requiresAuth,
    get title() {
      return tr(titleKey);
    },
  };
  // Set on the object itself, never as `{ ...route(...), ownerOnly: true }`: a spread would copy the value of the
  // `title` getter once, in the language that was active when this module loaded.
  if (ownerOnly) def.ownerOnly = true;
  return def;
}

export const ROUTE_DEFS: RouteDef[] = [
  route('/', 'shell.route.home', false),
  route('/login', 'shell.route.login', false),
  route('/register', 'shell.route.register', false),
  // Password reset by e-mail (public; the page titles live in the 'auth' catalogue area).
  route('/forgot-password', 'auth.forgot.title', false),
  route('/reset-password', 'auth.reset.title', false),
  route('/new', 'shell.route.newEntry', true),
  route('/entry/:id', 'shell.route.entry', true),
  route('/entry/:id/edit', 'shell.route.editEntry', true),
  route('/diary', 'shell.route.diary', true),
  route('/day/:date', 'shell.route.day', true),
  route('/calendar', 'shell.route.calendar', true),
  route('/habits', 'shell.route.habits', true),
  route('/insights', 'shell.route.insights', true),
  route('/stats', 'shell.route.stats', true),
  route('/search', 'shell.route.search', true),
  route('/backup', 'shell.route.backup', true),
  route('/settings', 'shell.route.settings', false),
  // The hosted server's owner only (UserProfile.owner, isOwnerUser); everyone else gets "Page not found" there.
  route('/owner-settings', 'shell.route.ownerSettings', true, true),
];

/** Title shown for "/" when nobody is logged in. */
export function welcomeTitle(): string {
  return tr('shell.route.welcome');
}

/** Title of the 404 page. */
export function notFoundTitle(): string {
  return tr('shell.notFoundTitle');
}

/**
 * The same titles as plain strings (live ES-module bindings: they follow the
 * current language). Prefer the functions above in new code.
 */
export let WELCOME_TITLE = welcomeTitle();
export let NOT_FOUND_TITLE = notFoundTitle();
subscribe(() => {
  WELCOME_TITLE = welcomeTitle();
  NOT_FOUND_TITLE = notFoundTitle();
});

/** Finds the route definition matching a concrete pathname (e.g. "/entry/12"). */
export function findRoute(pathname: string): RouteDef | null {
  for (const def of ROUTE_DEFS) {
    if (matchPath({ path: def.path, end: true }, pathname)) return def;
  }
  return null;
}

/** findRoute, except that an owner-only route counts as unknown for anyone but the owner. */
export function visibleRoute(pathname: string, owner: boolean): RouteDef | null {
  const def = findRoute(pathname);
  return def?.ownerOnly && !owner ? null : def;
}

/** Catalogue keys of the navigation labels (shared/constants.ts NAV_ITEMS, and OWNER_NAV_ITEM), by path. */
const NAV_LABEL_KEYS: Record<string, string> = {
  '/': 'shell.nav.home',
  '/new': 'shell.nav.newEntry',
  '/diary': 'shell.nav.diary',
  '/calendar': 'shell.nav.calendar',
  '/habits': 'shell.nav.habits',
  '/insights': 'shell.nav.insights',
  '/stats': 'shell.nav.stats',
  '/search': 'shell.nav.search',
  '/backup': 'shell.nav.backup',
  '/settings': 'shell.nav.settings',
  '/owner-settings': 'shell.nav.ownerSettings',
};

/**
 * The menu item of the "Owner settings" page, right after Settings in every menu, for the hosted server's owner only
 * (NavBar on the computer, MainMenu on the phones). Deliberately NOT a `NavItem`: it is not in NAV_SEEDS / NAV_ITEMS
 * (shared/constants.ts) or in the phone's MENU_PATHS, which also feed the Alt+digit shortcuts (every digit is taken),
 * the shortcuts dialog and the tests that pin those lists. Its label comes through `navItemLabel` like the others.
 */
export const OWNER_NAV_ITEM: Pick<NavItem, 'path' | 'label'> = { path: PATHS.ownerSettings, label: 'Owner settings' };

/**
 * Label of a navigation item in the current language: its 'shell.nav.*' key,
 * else the title of the route it points at, else the label defined in NAV_ITEMS.
 */
export function navItemLabel(item: Pick<NavItem, 'path' | 'label'>): string {
  const key = NAV_LABEL_KEYS[item.path];
  if (key) {
    const text = tr(key);
    if (text !== key) return text;
  }
  return findRoute(item.path)?.title ?? item.label;
}
