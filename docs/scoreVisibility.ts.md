# File: `frontend/utils/scoreVisibility.ts`

## Purpose

Provides score-hiding and reveal-policy helpers used by game cards.

## Key Function

### `shouldHideFavoriteGameScore(options)`

Returns whether a game's score should be concealed:

- When `hideFavoriteScores` is provided, conceals only games involving a favorite team when the option is enabled. This applies to live and past games alike.
- When the option is omitted, preserves the legacy behavior: favorite games are concealed only when scores are enabled and the game is not live.

The separate `showScores` flag still controls the hide-all mode.

### `getScoreRevealGameKey(game)`

Creates a stable key from the unordered pair of team IDs and the UTC start date
and hour. It does not depend on the provider's game ID, so the same game uses
the same reveal state across pages and data sources.

### `shouldResetRevealedScore(previous, current)`

Returns whether a previously revealed game should be hidden again because the
same mounted card entered a different hidden policy. A missing previous policy
or a different game key does not reset the reveal; this lets a remounted card
restore the game from the session-level revealed-game set after navigation.
