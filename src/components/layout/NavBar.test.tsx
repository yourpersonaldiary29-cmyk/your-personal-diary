import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import { NAV_ITEMS } from '@shared/constants';
import type { UserProfile } from '@shared/types';
import { T } from '@/constants/texts';
import { Providers, renderWithProviders, sampleOwner, sampleUser } from '@/test/render';
import { NAV_AUTH_LIST_ID, NAV_LIST_ID, NavBar } from './NavBar';

describe('NavBar', () => {
  it('anonymous: shows every nav item in order plus הרשמה and התחבר', () => {
    renderWithProviders(<NavBar />, { auth: 'anonymous' });
    const nav = screen.getByRole('navigation', { name: T.mainNavLabel });
    const links = within(nav).getAllByRole('link');
    const labels = links.map((l) => l.textContent);
    expect(labels).toEqual([...NAV_ITEMS.map((i) => i.label), T.register, T.login]);
    // MemoryRouter renders plain paths (the HashRouter in the app adds "#").
    expect(within(nav).getByRole('link', { name: T.register })).toHaveAttribute('href', '/register');
    expect(within(nav).getByRole('link', { name: T.login })).toHaveAttribute('href', '/login');
    expect(within(nav).queryByText(T.greeting(sampleUser.firstName))).not.toBeInTheDocument();
  });

  it('anonymous: the two account links are a list of their own after the page links', () => {
    renderWithProviders(<NavBar />, { auth: 'anonymous' });
    const nav = screen.getByRole('navigation', { name: T.mainNavLabel });
    const [pages, account, ...rest] = within(nav).getAllByRole('list');
    expect(rest).toHaveLength(0);
    expect(pages).toHaveAttribute('id', NAV_LIST_ID);
    expect(within(pages).getAllByRole('listitem')).toHaveLength(NAV_ITEMS.length);
    expect(account).toHaveAttribute('id', NAV_AUTH_LIST_ID);
    // Together in one list, so they wrap (and are pushed to the end of the row) as a pair.
    expect(within(account).getAllByRole('link').map((l) => l.textContent)).toEqual([T.register, T.login]);
    expect(account).toHaveClass('nav__list', 'nav__list--auth');
  });

  it('authenticated: page links only - no account links and no greeting in the navigation', () => {
    renderWithProviders(<NavBar />, { auth: 'authenticated' });
    const nav = screen.getByRole('navigation', { name: T.mainNavLabel });
    expect(within(nav).queryByRole('link', { name: T.register })).not.toBeInTheDocument();
    expect(within(nav).queryByRole('link', { name: T.login })).not.toBeInTheDocument();
    expect(within(nav).getAllByRole('link')).toHaveLength(NAV_ITEMS.length);
    // One list whose items are exactly the page links: nothing else can take room in the row.
    expect(within(nav).getAllByRole('list')).toHaveLength(1);
    expect(within(nav).getAllByRole('listitem')).toHaveLength(NAV_ITEMS.length);
    for (const item of within(nav).getAllByRole('listitem')) {
      expect(within(item).getByRole('link')).toBeInTheDocument();
    }
    // The greeting sentence lives in the header (Greeting.tsx), neither in the navigation landmark
    // nor - as an earlier review found - as an item of its list.
    expect(within(nav).queryByText(T.greeting('דנה'))).not.toBeInTheDocument();
    expect(within(nav).queryByText(T.greetingShort('דנה'))).not.toBeInTheDocument();
    expect(nav.querySelector('p')).toBeNull();
  });

  it('marks the current page with aria-current', () => {
    renderWithProviders(<NavBar />, { auth: 'authenticated', route: '/diary' });
    const current = screen.getByRole('link', { name: 'היומן שלי' });
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'דף הבית' })).not.toHaveAttribute('aria-current');
  });

  it('has a menu toggle wired with aria-expanded / aria-controls', async () => {
    const { user } = renderWithProviders(<NavBar />, { auth: 'anonymous' });
    const toggle = screen.getByRole('button', { name: T.menu });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    // Anonymous: the button shows and hides both lists.
    expect(toggle).toHaveAttribute('aria-controls', `${NAV_LIST_ID} ${NAV_AUTH_LIST_ID}`);
    for (const id of [NAV_LIST_ID, NAV_AUTH_LIST_ID]) expect(document.getElementById(id)).not.toBeNull();
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });

  it('signed in, the menu toggle controls the one list there is', () => {
    renderWithProviders(<NavBar />, { auth: 'authenticated' });
    expect(screen.getByRole('button', { name: T.menu })).toHaveAttribute('aria-controls', NAV_LIST_ID);
    expect(document.getElementById(NAV_AUTH_LIST_ID)).toBeNull();
  });
});

describe('NavBar: "Owner settings" (the hosted server\'s owner only)', () => {
  const pageList = () => {
    const list = document.getElementById(NAV_LIST_ID);
    if (!list) throw new Error('the list of page links is missing');
    return list;
  };

  it('the owner has 11 items: "Owner settings" is the last one, right after Settings, in the same list', () => {
    renderWithProviders(<NavBar />, { auth: 'authenticated', user: sampleOwner, locale: 'en' });
    const nav = screen.getByRole('navigation', { name: T.mainNavLabel });
    expect(within(nav).getAllByRole('list')).toHaveLength(1);
    const items = within(pageList()).getAllByRole('listitem');
    expect(items).toHaveLength(11);
    expect(items).toHaveLength(NAV_ITEMS.length + 1);
    for (const item of items) expect(item).toHaveClass('nav__item');
    const links = within(nav).getAllByRole('link');
    expect(links.map((l) => l.textContent).slice(-2)).toEqual(['Settings', 'Owner settings']);
    const owner = within(nav).getByRole('link', { name: 'Owner settings' });
    // MemoryRouter renders plain paths (the HashRouter in the app adds "#").
    expect(owner).toHaveAttribute('href', '/owner-settings');
    expect(owner).toHaveClass('nav__link');
    expect(owner).not.toHaveAttribute('aria-current');
  });

  it('the label follows the UI language (Hebrew here)', () => {
    renderWithProviders(<NavBar />, { auth: 'authenticated', user: sampleOwner });
    const nav = screen.getByRole('navigation', { name: T.mainNavLabel });
    expect(within(nav).getAllByRole('link').map((l) => l.textContent).slice(-2)).toEqual(['הגדרות', 'הגדרות בעלים']);
  });

  it.each<[string, UserProfile]>([
    ['an account without the flag', sampleUser],
    ['an account the server marked as not the owner', { ...sampleUser, owner: false }],
    ['a guest, even with the flag', { ...sampleOwner, id: 'g_1', username: '_guest_1', guest: true }],
  ])('%s: 10 items and no "Owner settings" link', (_name, user) => {
    renderWithProviders(<NavBar />, { auth: 'authenticated', user, locale: 'en' });
    const nav = screen.getByRole('navigation', { name: T.mainNavLabel });
    expect(within(pageList()).getAllByRole('listitem')).toHaveLength(10);
    expect(within(nav).queryByRole('link', { name: 'Owner settings' })).not.toBeInTheDocument();
    expect(nav.querySelector('a[href="/owner-settings"]')).toBeNull();
  });

  it('a visitor never gets it, also on its address', () => {
    renderWithProviders(<NavBar />, { auth: 'anonymous', route: '/owner-settings', locale: 'en' });
    expect(screen.queryByRole('link', { name: 'Owner settings' })).not.toBeInTheDocument();
  });

  it('on the page itself the item is the current page (aria-current="page"), and Settings is not', () => {
    renderWithProviders(<NavBar />, { auth: 'authenticated', user: sampleOwner, route: '/owner-settings', locale: 'en' });
    const nav = screen.getByRole('navigation', { name: T.mainNavLabel });
    const current = within(nav)
      .getAllByRole('link')
      .filter((l) => l.getAttribute('aria-current') === 'page');
    expect(current.map((l) => l.textContent)).toEqual(['Owner settings']);
    expect(within(nav).getByRole('link', { name: 'Owner settings' })).toHaveClass('nav__link--active');
    expect(within(nav).getByRole('link', { name: 'Settings' })).not.toHaveAttribute('aria-current');
  });

  it('the item goes with the flag and with the session', () => {
    const view = (options: Parameters<typeof renderWithProviders>[1]) => (
      <Providers options={{ locale: 'en', ...options }}>
        <NavBar />
      </Providers>
    );
    const { rerender } = renderWithProviders(<NavBar />, { auth: 'authenticated', user: sampleOwner, locale: 'en' });
    expect(screen.getByRole('link', { name: 'Owner settings' })).toBeInTheDocument();
    // A later /me without the flag (the owner changed on the server).
    rerender(view({ auth: 'authenticated', user: sampleUser }));
    expect(screen.queryByRole('link', { name: 'Owner settings' })).not.toBeInTheDocument();
    rerender(view({ auth: 'authenticated', user: sampleOwner }));
    expect(screen.getByRole('link', { name: 'Owner settings' })).toBeInTheDocument();
    // Signed out.
    rerender(view({ auth: 'anonymous' }));
    expect(screen.queryByRole('link', { name: 'Owner settings' })).not.toBeInTheDocument();
  });
});
