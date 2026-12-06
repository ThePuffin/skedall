# File: `frontend/hooks/useNativeCalendarSync.ts`

## Purpose

Owns the device-local calendar-sync preference, permission flow, lifecycle reconciliation, and
selection-change handling. `NativeCalendarSyncProvider` exposes the hook state/actions to app
screens.

## Exposed state and actions

- `isSyncEnabled`, `isSyncing`, `isReady`, `isAvailable`, and `errorMessage`
- `toggleCalendarSync()` requests calendar access and performs the initial sync, or disables sync
  and removes tracked events.
- `syncSingleMatch(match, action)` handles one match immediately.
- `downloadSingleGameIcs(match)` exports one game to the native share sheet / browser download.
- `downloadAllFavoritesIcs()` exports the current `gameSelected` cache; the service reports an
  explicit error when the list is empty.

## Lifecycle behavior

- On launch, restores the preference from AsyncStorage and reconciles bookmarks if permission is
  still granted. Each stored match is refreshed through `GET /games/:uniqueId` so reschedules and
  final scores are reflected in the calendar.
- Reconciles when the app returns to `active`, at most once per five minutes.
- Subscribes to the cross-platform game-selection event. A single add/remove uses the single-match
  operation; multiple changes or changed match details use full reconciliation.
- Permission revocation is reported in the Connection tab; the hook does not silently disable the
  user's saved preference.
