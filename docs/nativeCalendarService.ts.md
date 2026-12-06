# File: `frontend/utils/nativeCalendarService.ts`

## Purpose

Provides the Expo Calendar operations for syncing bookmarked `GameFormatted` matches into a
device-local `Skedall games` calendar. The existing app has no favorite-matches list endpoint; the
Agenda bookmark cache (`gameSelected`, also mirrored through Firestore) is the source of truth.
On full reconciliation, each bookmark is refreshed through the existing `GET /games/:uniqueId`
endpoint before its calendar event is updated.

## Storage

- `nativeCalendarId` stores the device calendar ID in AsyncStorage.
- `nativeCalendarEventMap` stores `Record<matchId, { nativeEventId, lastHash }>` in AsyncStorage.
  The earlier `{ eventId, snapshot }` format is migrated when it is read.
- A missing saved calendar is recreated and its old event mapping discarded. An existing saved
  calendar is renamed to `Skedall games` if needed. Individual deleted events are detected by
  listing the dedicated calendar before reconciliation.

## Key Functions

### `requestCalendarPermissions()`

Checks the current permission before prompting, avoids re-prompting when the OS says it cannot ask
again, and returns Expo's `PermissionResponse`. Expo Calendar SDK 52 requests **full** event access
on iOS 17+ (`requestFullAccessToEvents`); write-only access is insufficient for reconciliation.

### `getOrCreateDedicatedCalendar()`

Verifies the stored calendar ID against device calendars. iOS prefers a writable CalDAV (including
iCloud) source, then another writable source; Android creates a local-account calendar with owner
access.

### `syncFavoriteMatches(matches)`

Creates missing events, updates only changed snapshots (start time, status, scores, title, venue,
or competition), and removes events for matches no longer bookmarked. If a mapped native event was
deleted manually, it is recreated. The frontend match model has no end-time field, so events use a
three-hour fallback duration.

### `syncSingleMatch(match, action)`

Creates/updates or removes one event for immediate bookmark changes.

### `clearAllSyncedEvents()`

Deletes the dedicated calendar, all events in it, and the local mapping when calendar access is
available. If the calendar was already removed from the device, it clears the stale local IDs.

## Platform configuration

`frontend/app.json` uses the `expo-calendar` config plugin. It generates these iOS keys, including
the iOS 17 full-access key:

```xml
<key>NSCalendarsUsageDescription</key>
<string>Allow SkedAll to read and update your calendars to sync bookmarked matches.</string>
<key>NSCalendarsFullAccessUsageDescription</key>
<string>Allow SkedAll to read and update your calendars to sync bookmarked matches.</string>
```

The plugin adds these Android permissions (also listed explicitly under `android.permissions` in
`app.json`):

```xml
<uses-permission android:name="android.permission.READ_CALENDAR" />
<uses-permission android:name="android.permission.WRITE_CALENDAR" />
```

After changing native config, rebuild the iOS/Android app. Expo Go does not include app-specific
native configuration changes.
