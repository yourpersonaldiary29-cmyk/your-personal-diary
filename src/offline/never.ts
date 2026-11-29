/**
 * Exhaustiveness of the switches over the operation kinds (section 4.4; calendar events, 2026-11-28): the
 * `default` of such a switch calls `assertNever(op)`, so a kind added to `SyncOp` without a case of its
 * own no longer compiles. Every forgotten kind used to be a silent fault (it compiled, uploaded, and was
 * not shown or not coalesced).
 *
 * At run time it does nothing and throws nothing: an operation of a kind this build does not know (a row
 * written by a newer app on the same device) takes the path its caller gives the unknown - the path it
 * took before the guard existed. Pure, no browser API (overlay/effects.ts imports it, and the server's
 * type check covers that file).
 */
export function assertNever(value: never): void {
  void value;
}
