# File: `frontend/components/ScoreToggle.tsx`

## Purpose

The **ScoreToggle** component displays score visibility choices using the shared `PillToggle` control.

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `boolean` or `ScoreVisibility` | Current selection |
| `onValueChange` | `(value) => void` | Receives the selected value |
| `includeFavoriteMode` | `boolean` | When enabled, offers `hide`, `hide-favorites`, and `show`; otherwise preserves the binary `hide` / `show` control |
| `style` | `StyleProp<ViewStyle>` | Optional toggle style |

## Score visibility modes

- `hide` — conceal all scores until each card's eye button is pressed.
- `hide-favorites` — show scores for non-favorite games and conceal favorite-team scores.
- `show` — show every score.

The favorite-only mode pairs a crossed-out eye with a star. The original boolean API remains available for places that still use a two-choice toggle.
