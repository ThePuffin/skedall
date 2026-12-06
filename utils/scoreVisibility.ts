interface FavoriteScoreVisibilityOptions {
  showScores: boolean;
  isFavorite: boolean;
  isLive: boolean;
  hideFavoriteScores?: boolean;
}

export const shouldHideFavoriteGameScore = ({
  showScores,
  isFavorite,
  isLive,
  hideFavoriteScores,
}: FavoriteScoreVisibilityOptions): boolean =>
  hideFavoriteScores === undefined
    ? showScores && isFavorite && !isLive
    : hideFavoriteScores && isFavorite;
