import React, { useRef } from "react";
import {
  ScrollView, View, StyleSheet, Text, PanResponder,
} from "react-native";
import { useShallow } from "zustand/react/shallow";
import { useHabitStore } from "../../store/habitStore";
import GoalRow from "./GoalRow";
import AddGoalRow from "./AddGoalRow";
import CalendarHeader from "../calendar/CalendarHeader";
import {
  Colors, FontSize, Spacing, CELL_SIZE, LABEL_WIDTH,
} from "../../../constants/theme";
import { useCalendar } from "../../hooks/useCalendar";

export default function GoalGrid() {
  // useShallow prevents infinite re-renders when .sort() returns a new array reference
  const goals = useHabitStore(
    useShallow((s) =>
      s.goals
        .filter((g) => g.personId === s.activePeopleId)
        .sort((a, b) => a.sortOrder - b.sortOrder)
    )
  );

  const {
    isMobile, visibleDays, canNextWeek, canPrevWeek, nextWeek, prevWeek,
  } = useCalendar();

  const minWidth = LABEL_WIDTH + visibleDays.length * CELL_SIZE;

  // Capture latest values in ref so the one-time PanResponder closure stays current
  const weekRef = useRef({ canNextWeek, canPrevWeek, nextWeek, prevWeek });
  weekRef.current = { canNextWeek, canPrevWeek, nextWeek, prevWeek };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gs) =>
        Math.abs(gs.dx) > 8 && Math.abs(gs.dx) > Math.abs(gs.dy) * 1.5,
      onPanResponderRelease: (_, gs) => {
        const { canNextWeek: cn, canPrevWeek: cp, nextWeek: nw, prevWeek: pw } =
          weekRef.current;
        if (gs.dx < -40 && cn) nw();
        else if (gs.dx > 40 && cp) pw();
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <View style={[styles.headerWrap, { minWidth }]}>
        <CalendarHeader />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { minWidth }]}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        {...(isMobile ? panResponder.panHandlers : {})}
        bounces={false}
        keyboardShouldPersistTaps="handled"
      >
        {goals.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Henüz alışkanlık yok</Text>
            <Text style={styles.emptyHint}>"+ Alışkanlık ekle" ile başlayın</Text>
          </View>
        ) : (
          goals.map((goal, index) => (
            <GoalRow
              key={goal.id}
              goalId={goal.id}
              title={goal.title}
              isFirst={index === 0}
              isLast={index === goals.length - 1}
            />
          ))
        )}

        <AddGoalRow />
        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  } as any,
  headerWrap: {
    backgroundColor: Colors.bg,
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  content: {
    flexGrow: 1,
  },
  empty: {
    paddingVertical: Spacing.xxl,
    alignItems: "flex-start",
    paddingLeft: Spacing.lg + 4,
  },
  emptyText: {
    fontSize: FontSize.md,
    color: Colors.gray500,
    fontWeight: "500",
  },
  emptyHint: {
    fontSize: FontSize.sm,
    color: Colors.gray400,
    marginTop: Spacing.xs,
  },
  bottomPad: {
    height: 60,
  },
});
