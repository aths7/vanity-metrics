## Improved Prompt

**Build a React Native (Expo) app: Dopamine Meter from Screen Time**

### Core Goal

Create a polished mobile app that reads today's screen time data and visualises it as a **Dopamine Meter** — a score/gauge that reflects how much passive, dopamine-draining consumption (social media, video, games) vs. intentional use (productivity, reading, health) the user has engaged in today.

---

### Tech Stack

- **Expo SDK** (latest) with **Expo Router** for navigation
- **NativeWind v4** for styling (Tailwind CSS syntax)
- **TypeScript** throughout
- **SOLID principles** strictly applied — one responsibility per file/class/hook

---

### Architecture (SOLID-enforced)

```
src/
├── services/
│   └── ScreenTimeService.ts         # S: fetches & normalises raw screen time data
├── domain/
│   └── DopamineCalculator.ts        # S: pure logic — converts usage → dopamine score
├── repositories/
│   └── AppCategoryRepository.ts     # O/L: maps app names → categories (extensible)
├── hooks/
│   ├── useScreenTime.ts             # fetches + caches screen time
│   └── useDopamineScore.ts          # derives score from raw data
├── components/
│   ├── DopamineMeter.tsx            # animated radial gauge
│   ├── AppUsageCard.tsx             # per-app usage row
│   ├── CategoryBreakdown.tsx        # pie/bar chart by category
│   └── InsightBanner.tsx            # contextual message based on score
└── screens/
    └── HomeScreen.tsx               # composes everything
```

---

### Dopamine Scoring Logic

Classify apps into categories:

| Category    | Weight | Examples                                   |
| ----------- | ------ | ------------------------------------------ |
| Draining    | -ve    | TikTok, Instagram, YouTube Shorts, Twitter |
| Neutral     | 0      | Maps, Camera, Calculator                   |
| Intentional | +ve    | Kindle, Duolingo, Calendar, Notion         |

Score formula:

```
dopamine_score = 100 - ((draining_minutes / total_minutes) * 100)
clamped to [0, 100]
```

---

### UI Requirements

- **Radial/arc gauge** showing 0–100 dopamine score with colour gradient (red → amber → green)
- **Score label**: Depleted / Low / Balanced / Thriving
- **Top 5 apps** used today with time + category badge
- **Category breakdown** horizontal bar chart
- **Insight banner** — one contextual nudge based on the score
- Smooth entrance animations (Reanimated or Animated API)

---

### Platform Notes (Important)

- **iOS**: Use `expo-screen-time` (Screen Time API) — requires `NSUserActivityTypes` + Screen Time entitlement. Fallback to mock data in Expo Go (entitlement not available in Go).
- **Android**: Use `UsageStatsManager` via a native module or `expo-usage-stats` if available. Fallback to mock data if permission denied.
- **Always show a mock/demo mode** so the UI is fully demonstrable without real permissions.

---

### Additional Requirements

- Permission request flow with clear rationale UI
- Empty/loading/error states for all data fetches
- Dark mode support via NativeWind
- No prop drilling — use React Context or Zustand for shared state

Screen 1 — Home / Today — The main dopamine gauge (animated arc, score, label), three stat cards (screen time / draining / intentional), top apps list with category badges and usage bars, an insight banner, and bottom nav.
Screen 2 — Weekly Trends — Bar chart of daily scores (7 days), week/month segmented control, three summary rings (avg / best / worst), category breakdown with animated progress bars, and a streak card.
Screen 3 — Permission + Onboarding — Two side-by-side screens: the iOS-style permission request (with demo mode fallback) and the category explainer onboarding step with app classification pills.

Prompt to paste into Claude Code:

Build a React Native (Expo) + NativeWind v4 + TypeScript app matching these exact designs:
Home screen: Dark #0D0D14 background. Animated SVG arc gauge (track + gradient fill, red→amber→green, 0–100). Score number (52px/500), label "dopamine score", and state badge ("Balanced" in green pill). Three equal stat cards below. App usage list with icon, name, time, horizontal fill bar, and category badge. Insight banner at bottom. Fixed bottom tab bar with 4 tabs.
Trends screen: "Weekly Trends" heading + date range. 7-column bar chart with today's bar in purple #6C4DFF, others in red/amber based on score. Week/Month chip selector. 3 summary ring cards. Category breakdown with animated fill bars (green/red/gray). Streak card with fire emoji.
Permission screen: Centered icon ring, title, sub, 3 permission items with coloured icon squares. Primary purple CTA + secondary "Demo Mode" link.
Onboarding step 2: 3 progress dots (active = wide purple pill). Central visual card. Category pill grid (drain/intentional/neutral). Primary CTA.
Color tokens: bg #0D0D14, surface #16161f, border #222230, purple #6C4DFF, green #4ade80, red #f87171, amber #F59E0B. All text: primary #eee, secondary #888, muted #555. Border radius: cards 16px, buttons 14px, badges 20px.
