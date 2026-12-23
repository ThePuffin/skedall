# File: `frontend/constants/UniversityLogos.tsx`

## Purpose

Frontend mirror of the university/college team logo fallback map. Used by the UI to display team logos when ESPN does not provide one.

This file is **generated automatically** — it is kept in sync with `backend/src/utils/UniversityLogos.ts` by:
- `backend/src/teams/teams.service.ts` (`generateLeaguesTeamsAndColorsFiles()`)
- `updateLeagues.js` (manual refresh script)

## Entry Shape

```typescript
export const UniversityLogos: Record<string, string> = {
  'ALA': 'https://a.espncdn.com/i/teamlogos/ncaa/500/12.png',
  'SMW': 'https://smwcathletics.com/assets/img/logo.png',
  'CBC': 'https://www.cbcmustangs.com/assets/logo.png',
  'RST': '', // no logo available
};
```

Key: team abbreviation (uppercase)
Value: logo URL string, or empty string `''` when no logo is available.

## Minor College Leagues (NAIA, NCAA D2, NCCAA)

Logos for lower-division teams (NAIA, NCAA D2, NCCAA) are merged into this file during `POST /teams/refresh` without those teams being stored in MongoDB. The merge is **additive-only** and **never overwrites an existing non-empty value**, preventing a lower-division logo from replacing a Division 1 logo that shares the same abbreviation.

## Related Files

- `backend/src/utils/UniversityLogos.ts` — backend source of truth (authoritative)
- `backend/docs/utils/UniversityLogos.ts.md` — backend documentation
- `backend/src/teams/teams.service.ts` — `mergeLogosContent()`, `mergeMinorLeagueLogos()`
- `updateLeagues.js` — manual refresh script