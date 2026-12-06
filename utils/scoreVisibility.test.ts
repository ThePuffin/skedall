import { shouldHideFavoriteGameScore } from './scoreVisibility';

describe('shouldHideFavoriteGameScore', () => {
  it('hides favorite games in favorite-only mode whether live or past', () => {
    expect(
      shouldHideFavoriteGameScore({
        showScores: true,
        isFavorite: true,
        isLive: true,
        hideFavoriteScores: true,
      }),
    ).toBe(true);
    expect(
      shouldHideFavoriteGameScore({
        showScores: true,
        isFavorite: true,
        isLive: false,
        hideFavoriteScores: true,
      }),
    ).toBe(true);
  });

  it('keeps non-favorite game scores visible in favorite-only mode', () => {
    expect(
      shouldHideFavoriteGameScore({
        showScores: true,
        isFavorite: false,
        isLive: false,
        hideFavoriteScores: true,
      }),
    ).toBe(false);
  });

  it('preserves the legacy behavior when no favorite-only mode is provided', () => {
    expect(
      shouldHideFavoriteGameScore({
        showScores: true,
        isFavorite: true,
        isLive: false,
      }),
    ).toBe(true);
    expect(
      shouldHideFavoriteGameScore({
        showScores: true,
        isFavorite: true,
        isLive: true,
      }),
    ).toBe(false);
  });
});
