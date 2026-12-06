# File: `frontend/utils/scheduleScrollTarget.ts`

## Purpose

Selects the game card that Schedule should bring into view after a team, league,
or opponent selection change.

## Key Function

### `getClosestScheduleGameId(games, now?)`

Returns the ID of the game with the earliest start time at or after `now`. If
there are no upcoming games, returns the ID of the most recently started past
game. Returns `null` when the list has no valid game date or ID. The optional
`now` timestamp defaults to the current time and makes the comparison
deterministic in tests.

## Data Flow

Schedule passes games matching its current team, opponent, and month filters.
The returned ID locates the card element to scroll into view after loading
completes.
