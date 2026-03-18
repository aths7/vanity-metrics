# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start dev server (Expo Go on device)
npx expo start --clear

# Tunnel mode (when LAN doesn't work)
npx expo start --tunnel --clear

# Platform-specific
npx expo start --ios
npx expo start --android

# Install new packages (always use --legacy-peer-deps due to peer dep conflicts)
npm install <package> --legacy-peer-deps

# Install Expo-managed packages (auto-resolves correct SDK-compatible version)
npx expo install <package>

# Check/fix SDK version compatibility
npx expo install --check
npx expo install --fix --npm -- --legacy-peer-deps
```

## Stack

- **Expo SDK 54** + **Expo Router 6** + **React Native 0.81** + **React 19**
- **NativeWind v4** (Tailwind CSS syntax for React Native) — configured via `tailwind.config.js`, `global.css`, and `metro.config.js`
- **react-native-reanimated 4** + **react-native-worklets 0.5.1** — worklets babel plugin must be in `babel.config.js`
- **react-native-svg 15** for the animated arc gauge
- **TypeScript** throughout; `typedRoutes` is intentionally disabled in `app.json`

## Architecture

### Data Flow

```
ScreenTimeService → useScreenTime hook → AppDataContext → screens/components
                                          ↓
                                    useDopamineScore → DopamineScore
```

`AppDataProvider` (in `app/_layout.tsx`) wraps the entire app. All screens consume `useAppData()` — never fetch data directly in screens.

### Scoring Formula

`dopamine_score = 100 - (draining_minutes / total_minutes * 100)`, clamped to [0, 100].

- Score 0–29 → Depleted, 30–54 → Low, 55–74 → Balanced, 75–100 → Thriving
- App categories live in `src/repositories/AppCategoryRepository.ts` — extend `DRAINING_APPS` / `INTENTIONAL_APPS` arrays to reclassify apps

### Navigation / Routing

Expo Router 6 file-based routing:

- `app/index.tsx` — always redirects to `/onboarding` on first load
- `app/onboarding.tsx` — 2-step horizontal pager (permission + category explainer)
- `app/(tabs)/` — tab group (Today, Trends, Apps, Settings)
- `app/(tabs)/_layout.tsx` — guards against direct tab access before onboarding; redirects to `/onboarding` if `onboardingComplete.value` is false

**Critical:** `onboardingComplete` in `src/state/onboardingState.ts` is a module-level mutable object (not React state). Set `.value = true` before calling `router.replace('/(tabs)')` from onboarding. This is the session-only gate — it resets on app restart.

**Root layout uses `<Slot />`** (not `<Stack>`). Using `<Stack>` in `_layout.tsx` caused "navigate before mount" errors. Navigation shape is controlled per-group.

### Styling

NativeWind classes can be used alongside `StyleSheet.create`. All color tokens are defined in `tailwind.config.js` (`bg`, `surface`, `border`, `purple`, `green`, `red`, `amber`). For dynamic styles (e.g. color based on score), use inline `style` props — NativeWind className doesn't support runtime interpolation.

### Mock / Demo Mode

`ScreenTimeService` always returns hardcoded mock data (no real Screen Time API calls). Adding real iOS Screen Time API requires a native development build with the Screen Time entitlement — not possible in Expo Go.
