import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { t } from '@shared/i18n';
import { setCurrentLocale } from '@/i18n/runtime';
import { pinLocaleForTests } from '@/i18n/test-utils';
import { ToastProvider, useToast } from './ToastContext';

pinLocaleForTests('he');

describe('ToastProvider', () => {
  it('names the toast region in the current UI language, also after the language changes', () => {
    render(
      <ToastProvider>
        <p>content</p>
      </ToastProvider>,
    );
    expect(screen.getByRole('region', { name: t('he', 'shell.toastRegion') })).toBeInTheDocument();

    // The provider lives outside the subtree that remounts on a language change.
    act(() => setCurrentLocale('en'));
    expect(screen.getByRole('region', { name: t('en', 'shell.toastRegion') })).toBeInTheDocument();
  });

  it('drops the toasts written in the previous language when the language changes, keeps new ones', () => {
    act(() => setCurrentLocale('ru'));
    const api: { current?: ReturnType<typeof useToast> } = {};
    function Grab() {
      api.current = useToast();
      return null;
    }
    render(
      <ToastProvider>
        <Grab />
      </ToastProvider>,
    );
    act(() => {
      api.current?.info(t('ru', 'auth.loggedOut'));
    });
    expect(screen.getByText(t('ru', 'auth.loggedOut'))).toBeInTheDocument();

    act(() => setCurrentLocale('he'));
    expect(screen.queryByText(t('ru', 'auth.loggedOut'))).not.toBeInTheDocument();
    act(() => {
      api.current?.info(t('he', 'auth.loggedOut'));
    });
    expect(screen.getByText(t('he', 'auth.loggedOut'))).toBeInTheDocument();
  });
});

describe('a persistent toast (round 3 of the reminders, item C: the in-app message of an event\'s reminder)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  function setup() {
    const api: { current?: ReturnType<typeof useToast> } = {};
    function Grab() {
      api.current = useToast();
      return null;
    }
    render(
      <ToastProvider>
        <Grab />
      </ToastProvider>,
    );
    return api;
  }

  it('stays after any time and closes by its button; an ordinary one still closes after its 8 seconds', () => {
    vi.useFakeTimers();
    const api = setup();
    act(() => {
      api.current?.info('An event starts soon', { persistent: true });
      api.current?.info('Saved');
    });
    expect(screen.getAllByTestId('toast')).toHaveLength(2);
    act(() => void vi.advanceTimersByTime(7999));
    expect(screen.getByText('Saved')).toBeInTheDocument();
    act(() => void vi.advanceTimersByTime(1));
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
    act(() => void vi.advanceTimersByTime(24 * 60 * 60_000));
    expect(screen.getByText('An event starts soon')).toBeInTheDocument();
    expect(api.current?.toasts.map((x) => x.persistent)).toEqual([true]);
    // Hovered and left again (the pause of an ordinary toast) does not give it a timer either.
    const toast = screen.getByTestId('toast');
    fireEvent.mouseEnter(toast);
    fireEvent.mouseLeave(toast);
    act(() => void vi.advanceTimersByTime(60_000));
    expect(screen.getByText('An event starts soon')).toBeInTheDocument();
    fireEvent.click(within(toast).getByRole('button', { name: t('he', 'shell.closeMessage') }));
    expect(screen.queryByText('An event starts soon')).not.toBeInTheDocument();
  });

  it('is closed by `dismiss` with its id, and leaves with its language like every toast', () => {
    const api = setup();
    let id = 0;
    act(() => {
      id = api.current!.info('Withdrawn', { persistent: true });
    });
    expect(screen.getByText('Withdrawn')).toBeInTheDocument();
    act(() => api.current?.dismiss(id));
    expect(screen.queryByText('Withdrawn')).not.toBeInTheDocument();
    act(() => {
      api.current?.info('Old language', { persistent: true });
    });
    act(() => setCurrentLocale('en'));
    expect(screen.queryByText('Old language')).not.toBeInTheDocument();
  });
});
