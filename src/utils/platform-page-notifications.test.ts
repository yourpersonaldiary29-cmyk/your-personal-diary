/**
 * `canAskForPageNotifications` (src/utils/platform.ts): the exact feature test the event form asks before
 * it puts the browser's notification question. While the permission is still undecided ('default') a page
 * notification shows nothing in any browser (the Notifications standard: the show steps run only once the
 * permission is 'granted'), and in a browser without page notifications - Chrome on an Android phone, where
 * they exist only through a service worker - the constructor throws. So an empty one is constructed and
 * closed at once; never while the permission is 'granted' (it would show) or 'denied'.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { canAskForPageNotifications } from './platform';

type Globals = { Notification?: unknown };

/** A fake `Notification` class: `works` false makes the constructor throw as Chrome on Android does. */
function installNotification(permission: NotificationPermission, works: boolean) {
  const constructed: { title: string; close: ReturnType<typeof vi.fn> }[] = [];
  class FakeNotification {
    static get permission() {
      return permission;
    }
    close = vi.fn();
    constructor(title: string) {
      if (!works) throw new TypeError("Failed to construct 'Notification': Illegal constructor. Use ServiceWorkerRegistration.showNotification() instead.");
      constructed.push({ title, close: this.close });
    }
  }
  (globalThis as Globals).Notification = FakeNotification;
  return constructed;
}

describe('canAskForPageNotifications', () => {
  afterEach(() => {
    delete (globalThis as Globals).Notification;
  });

  it('yes: undecided, and the browser constructs a page notification (an empty one, closed at once)', () => {
    const constructed = installNotification('default', true);
    expect(canAskForPageNotifications()).toBe(true);
    expect(constructed).toHaveLength(1);
    expect(constructed[0].title).toBe('');
    expect(constructed[0].close).toHaveBeenCalledTimes(1);
  });

  it('no: undecided, but the constructor throws (page notifications only through a service worker)', () => {
    const constructed = installNotification('default', false);
    expect(canAskForPageNotifications()).toBe(false);
    expect(constructed).toHaveLength(0);
  });

  it('never constructs anything while the permission is granted or denied (and answers no)', () => {
    for (const permission of ['granted', 'denied'] as const) {
      const constructed = installNotification(permission, true);
      expect(canAskForPageNotifications(), permission).toBe(false);
      expect(constructed, permission).toHaveLength(0);
    }
  });

  it('no Notification at all: no', () => {
    expect(canAskForPageNotifications()).toBe(false);
  });
});
