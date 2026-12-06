# File: `frontend/utils/scoreVisibility.ts`

## Purpose

Provides the score-hiding predicate used by game cards.

## Key Function

### `shouldHideFavoriteGameScore(options)`

Returns whether a game's score should be concealed:

- When `hideFavoriteScores` is provided, conceals only games involving a favorite team when the option is enabled. This applies to live and past games alike.
- When the option is omitted, preserves the legacy behavior: favorite games are concealed only when scores are enabled and the game is not live.

The separate `showScores` flag still controls the hide-all mode.
