import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Person, Goal, CheckMap } from "../types";
import { checkKey, todayKey } from "../utils/dateUtils";

// ── Mock seed ───────────────────────────────────────────────────────────────

const MOCK_PEOPLE: Person[] = [
  { id: "p1", name: "Ahmet", createdAt: "2026-05-01" },
  { id: "p2", name: "Ayşe",  createdAt: "2026-05-01" },
];

const MOCK_GOALS: Goal[] = [
  { id: "g1", personId: "p1", title: "Günde 30 dk kitap oku", sortOrder: 0, createdAt: "2026-05-01" },
  { id: "g2", personId: "p1", title: "Kur'an oku",            sortOrder: 1, createdAt: "2026-05-01" },
  { id: "g3", personId: "p1", title: "Tefsir oku",            sortOrder: 2, createdAt: "2026-05-01" },
  { id: "g4", personId: "p1", title: "İngilizce çalış",       sortOrder: 3, createdAt: "2026-05-01" },
  { id: "g5", personId: "p1", title: "Spor yap",              sortOrder: 4, createdAt: "2026-05-01" },
  { id: "g6", personId: "p2", title: "Su iç (2L)",            sortOrder: 0, createdAt: "2026-05-01" },
  { id: "g7", personId: "p2", title: "Şeker tüketme",         sortOrder: 1, createdAt: "2026-05-01" },
  { id: "g8", personId: "p2", title: "Günlük plan yap",       sortOrder: 2, createdAt: "2026-05-01" },
  { id: "g9", personId: "p2", title: "Blog yazısı yaz",       sortOrder: 3, createdAt: "2026-05-01" },
];

function buildMockChecks(): CheckMap {
  const checks: CheckMap = {};
  const now   = new Date();
  const year  = now.getFullYear();
  const month = now.getMonth();

  ["g1", "g2", "g3", "g4", "g5"].forEach((goalId) => {
    for (let d = 1; d <= now.getDate(); d++) {
      if (Math.random() > 0.4) checks[checkKey(goalId, new Date(year, month, d))] = true;
    }
  });
  ["g6", "g7", "g8", "g9"].forEach((goalId) => {
    for (let d = 1; d <= now.getDate(); d++) {
      if (Math.random() > 0.5) checks[checkKey(goalId, new Date(year, month, d))] = true;
    }
  });
  return checks;
}

// ── Types ────────────────────────────────────────────────────────────────────

interface CalendarState {
  viewYear:   number;
  viewMonth:  number;
  weekOffset: number;
}

export interface HabitState {
  people:         Person[];
  activePeopleId: string | null;
  goals:          Goal[];
  checks:         CheckMap;
  calendar:       CalendarState;

  addPerson:      (name: string) => void;
  updatePerson:   (id: string, name: string) => void;
  deletePerson:   (id: string) => void;
  setActivePerson:(id: string) => void;

  addGoal:      (title: string) => void;
  deleteGoal:   (id: string) => void;
  moveGoalUp:   (id: string) => void;
  moveGoalDown: (id: string) => void;

  toggleCheck: (goalId: string, date: Date) => void;

  prevMonth: () => void;
  nextMonth: () => void;
  prevWeek:  () => void;
  nextWeek:  () => void;
}

type PersistedState = Pick<HabitState,
  "people" | "activePeopleId" | "goals" | "checks" | "calendar"
>;

// ── Store ────────────────────────────────────────────────────────────────────

const now = new Date();

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get): HabitState => ({
      people:         MOCK_PEOPLE,
      activePeopleId: MOCK_PEOPLE[0].id,
      goals:          MOCK_GOALS,
      checks:         buildMockChecks(),
      calendar: {
        viewYear:   now.getFullYear(),
        viewMonth:  now.getMonth(),
        weekOffset: 0,
      },

      // ── People ──────────────────────────────────────────────────────────

      addPerson: (name) => {
        const person: Person = {
          id: `p_${Date.now()}`,
          name: name.trim(),
          createdAt: todayKey(),
        };
        set((s) => ({ people: [...s.people, person], activePeopleId: person.id }));
      },

      updatePerson: (id, name) =>
        set((s) => ({
          people: s.people.map((p) =>
            p.id === id ? { ...p, name: name.trim() } : p
          ),
        })),

      deletePerson: (id) =>
        set((s) => {
          const remaining = s.people.filter((p) => p.id !== id);
          const goalIds   = s.goals.filter((g) => g.personId === id).map((g) => g.id);
          const checks    = { ...s.checks };
          Object.keys(checks).forEach((k) => {
            if (goalIds.some((gid) => k.startsWith(gid + ":"))) delete checks[k];
          });
          return {
            people:         remaining,
            goals:          s.goals.filter((g) => g.personId !== id),
            checks,
            activePeopleId: s.activePeopleId === id
              ? (remaining[0]?.id ?? null)
              : s.activePeopleId,
          };
        }),

      setActivePerson: (id) => set({ activePeopleId: id }),

      // ── Goals ────────────────────────────────────────────────────────────

      addGoal: (title) => {
        const { activePeopleId, goals } = get();
        if (!activePeopleId) return;
        const sortOrder = goals.filter((g) => g.personId === activePeopleId).length;
        const goal: Goal = {
          id: `g_${Date.now()}`,
          personId: activePeopleId,
          title: title.trim(),
          sortOrder,
          createdAt: todayKey(),
        };
        set((s) => ({ goals: [...s.goals, goal] }));
      },

      deleteGoal: (id) =>
        set((s) => {
          const checks = { ...s.checks };
          Object.keys(checks).forEach((k) => {
            if (k.startsWith(id + ":")) delete checks[k];
          });
          return { goals: s.goals.filter((g) => g.id !== id), checks };
        }),

      moveGoalUp: (id) =>
        set((s) => {
          const sorted = s.goals
            .filter((g) => g.personId === s.activePeopleId)
            .sort((a, b) => a.sortOrder - b.sortOrder);
          const idx = sorted.findIndex((g) => g.id === id);
          if (idx <= 0) return s;
          const above = sorted[idx - 1];
          const curr  = sorted[idx];
          return {
            goals: s.goals.map((g) => {
              if (g.id === curr.id)  return { ...g, sortOrder: above.sortOrder };
              if (g.id === above.id) return { ...g, sortOrder: curr.sortOrder };
              return g;
            }),
          };
        }),

      moveGoalDown: (id) =>
        set((s) => {
          const sorted = s.goals
            .filter((g) => g.personId === s.activePeopleId)
            .sort((a, b) => a.sortOrder - b.sortOrder);
          const idx = sorted.findIndex((g) => g.id === id);
          if (idx < 0 || idx >= sorted.length - 1) return s;
          const below = sorted[idx + 1];
          const curr  = sorted[idx];
          return {
            goals: s.goals.map((g) => {
              if (g.id === curr.id)  return { ...g, sortOrder: below.sortOrder };
              if (g.id === below.id) return { ...g, sortOrder: curr.sortOrder };
              return g;
            }),
          };
        }),

      // ── Checks ───────────────────────────────────────────────────────────

      toggleCheck: (goalId, date) => {
        const key = checkKey(goalId, date);
        set((s) => {
          const checks = { ...s.checks };
          if (checks[key]) delete checks[key];
          else checks[key] = true;
          return { checks };
        });
      },

      // ── Calendar ─────────────────────────────────────────────────────────

      prevMonth: () =>
        set((s) => {
          let { viewYear, viewMonth } = s.calendar;
          viewMonth -= 1;
          if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
          return { calendar: { viewYear, viewMonth, weekOffset: 0 } };
        }),

      nextMonth: () =>
        set((s) => {
          let { viewYear, viewMonth } = s.calendar;
          viewMonth += 1;
          if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
          return { calendar: { viewYear, viewMonth, weekOffset: 0 } };
        }),

      prevWeek: () =>
        set((s) => ({
          calendar: {
            ...s.calendar,
            weekOffset: Math.max(0, s.calendar.weekOffset - 1),
          },
        })),

      nextWeek: () =>
        set((s) => ({
          calendar: {
            ...s.calendar,
            weekOffset: s.calendar.weekOffset + 1,
          },
        })),
    }),
    {
      name:    "habitgrid-v1",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state): PersistedState => ({
        people:         state.people,
        activePeopleId: state.activePeopleId,
        goals:          state.goals,
        checks:         state.checks,
        calendar:       state.calendar,
      }),
    }
  )
);
