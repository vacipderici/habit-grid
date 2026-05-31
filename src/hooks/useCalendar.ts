import { useWindowDimensions } from "react-native";
import { useShallow } from "zustand/react/shallow";
import { useHabitStore } from "../store/habitStore";
import {
  getDaysOfMonth,
  getWeekDays,
  totalWeeks,
  formatMonthYear,
  todayKey,
  toDateKey,
} from "../utils/dateUtils";
import { MOBILE_BREAKPOINT } from "../../constants/theme";

export function useCalendar() {
  const { width } = useWindowDimensions();
  const isMobile = width < MOBILE_BREAKPOINT;

  const { viewYear, viewMonth, weekOffset } = useHabitStore(
    useShallow((s) => ({
      viewYear:   s.calendar.viewYear,
      viewMonth:  s.calendar.viewMonth,
      weekOffset: s.calendar.weekOffset,
    }))
  );

  const { prevMonth, nextMonth, prevWeek, nextWeek } = useHabitStore(
    useShallow((s) => ({
      prevMonth: s.prevMonth,
      nextMonth: s.nextMonth,
      prevWeek:  s.prevWeek,
      nextWeek:  s.nextWeek,
    }))
  );

  const allDays     = getDaysOfMonth(viewYear, viewMonth);
  const visibleDays = isMobile
    ? getWeekDays(viewYear, viewMonth, weekOffset)
    : allDays;

  const maxWeekOffset = totalWeeks(viewYear, viewMonth) - 1;
  const today         = todayKey();
  const canPrevWeek   = weekOffset > 0;
  const canNextWeek   = weekOffset < maxWeekOffset;

  const weekRangeLabel = isMobile
    ? (() => {
        const first = visibleDays[0];
        const last  = visibleDays[visibleDays.length - 1];
        if (!first || !last) return "";
        return `${first.getDate()}–${last.getDate()}`;
      })()
    : "";

  return {
    isMobile,
    viewYear,
    viewMonth,
    visibleDays,
    weekOffset,
    monthLabel: formatMonthYear(viewYear, viewMonth),
    weekRangeLabel,
    today,
    canPrevWeek,
    canNextWeek,
    prevMonth,
    nextMonth,
    prevWeek,
    nextWeek,
    isToday: (date: Date) => toDateKey(date) === today,
  };
}
