# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project: HabitGrid

Shared habit tracking web app. React Native Web + Expo Router + Zustand. Minimal B&W paper-like UI. No auth in v1.

## Tech Stack

- Expo ~56 + Expo Router ~56
- React Native 0.85 / React 19 / React Native Web 0.21
- TypeScript (strict)
- Zustand 5 with `persist` middleware + AsyncStorage
- Supabase (phase 3 — not connected yet)
- Vercel (phase 4 deployment)

## Commands

```bash
# Primary command — opens browser at http://localhost:8081
npm run web

# Interactive Expo dev menu (choose web/iOS/Android)
npm start

# Type-check without building
npx tsc --noEmit

# iOS simulator / Android emulator
npm run ios
npm run android
```

## Project Structure

```
app/                   Expo Router pages (file-based routing)
  _layout.tsx          Root layout + SafeAreaProvider
  (tabs)/
    _layout.tsx        Tab bar (Habits / Stats / Settings)
    index.tsx          Main habits screen
    stats.tsx          Placeholder (coming soon)
    settings.tsx       Placeholder (coming soon)
src/
  components/
    calendar/          MonthNav, CalendarHeader
    goals/             GoalGrid, GoalRow, GoalLabel, AddGoalRow
    grid/              DayCell
    people/            PersonSwitcher, PersonTab, AddPersonModal
    ui/                Button, Modal, AppTextInput, IconButton
  hooks/               useCalendar.ts
  store/               habitStore.ts (Zustand + AsyncStorage persist)
  types/               index.ts  (Person, Goal, CheckMap)
  utils/               dateUtils.ts
constants/
  theme.ts             Colors, Spacing, FontSize, CELL_SIZE=30, LABEL_WIDTH=130
```

## Key Conventions

- **Responsive**: `useWindowDimensions()` — mobile < 768px shows 7-day view; desktop shows full month
- **Delete UX**: hover (web) or long-press (native) on a person tab / goal label reveals × button
- **State**: Zustand store, persisted to AsyncStorage. Mock data seeds on first load, replaced by stored data on subsequent loads
- **Check key format**: `"goalId:YYYY-MM-DD"` — used as key in `checks: CheckMap`
- **Infinite-loop guard**: use `useShallow` from `zustand/react/shallow` for any selector that returns a new array reference (e.g., filtered/sorted goal lists)
- **Grid alignment**: `LABEL_WIDTH` (130px) is the ONLY thing controlling column alignment. CalendarHeader's `labelSpacer` and GoalLabel's `width` must both equal `LABEL_WIDTH`
- Swipe left/right on mobile to paginate weeks (PanResponder in GoalGrid)

## Development Phases

- [x] Phase 1: Project scaffold + TypeScript
- [x] Phase 2: UI with mock data + AsyncStorage
- [ ] Phase 3: Supabase backend + Realtime
- [ ] Phase 4: Vercel deployment
