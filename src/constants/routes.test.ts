/**
 * The route table's "Owner settings" entry (design A.1): the hosted server's owner's page, unknown to everyone else.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { NAV_ITEMS } from '@shared/constants';
import { __resetLocaleForTests, setCurrentLocale } from '@/i18n/runtime';
import { OWNER_NAV_ITEM, PATHS, ROUTE_DEFS, findRoute, navItemLabel, notFoundTitle, visibleRoute } from './routes';

afterEach(() => {
  __resetLocaleForTests();
});

describe('the "Owner settings" route', () => {
  it('exists at /owner-settings, needs a session and is the one owner-only route', () => {
    expect(PATHS.ownerSettings).toBe('/owner-settings');
    const def = findRoute('/owner-settings');
    expect(def).toMatchObject({ path: '/owner-settings', titleKey: 'shell.route.ownerSettings', requiresAuth: true, ownerOnly: true });
    expect(ROUTE_DEFS.filter((d) => d.ownerOnly).map((d) => d.path)).toEqual(['/owner-settings']);
    // Every other route carries no `ownerOnly` property at all (route() sets it only when true).
    for (const other of ROUTE_DEFS.filter((d) => d.path !== '/owner-settings')) expect('ownerOnly' in other, other.path).toBe(false);
    // Right after Settings in the table.
    const paths = ROUTE_DEFS.map((d) => d.path);
    expect(paths.indexOf('/owner-settings')).toBe(paths.indexOf('/settings') + 1);
    // Not a page of Settings: "/settings/..." would mark Settings as the current page in both menus.
    expect(findRoute('/settings/owner')).toBeNull();
    expect(findRoute('/owner-settings/extra')).toBeNull();
  });

  it('its title follows a language change at run time (a getter, never a value copied once)', () => {
    const def = findRoute('/owner-settings');
    setCurrentLocale('en');
    expect(def?.title).toBe('Owner settings');
    setCurrentLocale('he');
    expect(def?.title).toBe('הגדרות בעלים');
    setCurrentLocale('en');
    expect(def?.title).toBe('Owner settings');
    // The property is a getter of the object itself.
    expect(typeof Object.getOwnPropertyDescriptor(def, 'title')?.get).toBe('function');
  });

  it('visibleRoute hides it from everyone but the owner; every other route is the same for both', () => {
    setCurrentLocale('en');
    expect(visibleRoute('/owner-settings', false)).toBeNull();
    expect(visibleRoute('/owner-settings', true)).toBe(findRoute('/owner-settings'));
    expect(visibleRoute('/owner-settings', true)?.title).toBe('Owner settings');
    // What the title becomes for anyone else: "Page not found".
    expect(visibleRoute('/owner-settings', false)?.title ?? notFoundTitle()).toBe('Page not found');
    for (const path of ['/', '/settings', '/diary', '/entry/12', '/backup']) {
      expect(visibleRoute(path, false), path).toBe(findRoute(path));
      expect(visibleRoute(path, true), path).toBe(findRoute(path));
    }
    expect(visibleRoute('/nowhere', true)).toBeNull();
  });

  it('the menu item: its label in the current language, and it is not one of the shared navigation items', () => {
    expect(OWNER_NAV_ITEM.path).toBe('/owner-settings');
    setCurrentLocale('en');
    expect(navItemLabel(OWNER_NAV_ITEM)).toBe('Owner settings');
    setCurrentLocale('he');
    expect(navItemLabel(OWNER_NAV_ITEM)).toBe('הגדרות בעלים');
    // NAV_ITEMS also feeds the Alt+digit shortcuts and the shortcuts dialog: the owner item is not there.
    expect(NAV_ITEMS.map((i) => i.path)).not.toContain('/owner-settings');
    expect(NAV_ITEMS).toHaveLength(10);
  });
});
