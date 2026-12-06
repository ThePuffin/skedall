# File: `frontend/utils/icsExportService.ts`

## Purpose

Creates and shares RFC 5545 iCalendar files for one game or all bookmarked games. The app uses
Expo FileSystem and Sharing on iOS/Android and a browser download on web; no backend export endpoint
is required.

## Key Functions

- `exportSingleGameIcs(game)` shares one game as an `.ics` file.
- `exportAllFavoritesIcs(games)` shares all supplied favorite games as one `.ics` file.
- `buildGamesIcsContent(games)` builds the calendar content for validation and tests. Empty lists,
  duplicate stable IDs, and invalid start times are rejected.

Each event gets a stable `game-{id}@skedall.app` UID, escaped text values, and folded lines within
the RFC 5545 75-octet limit. Events use a three-hour fallback duration because `GameFormatted` does
not include an end time. The pre-existing `generateICSFile` and `exportGamesToICS` exports in
`utils.tsx` remain aliases for compatibility.
