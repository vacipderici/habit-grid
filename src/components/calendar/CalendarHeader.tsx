import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {
  Colors, FontSize, CELL_SIZE, LABEL_WIDTH, HEADER_HEIGHT,
} from "../../../constants/theme";
import { useCalendar } from "../../hooks/useCalendar";
import { shortDayName } from "../../utils/dateUtils";

export default function CalendarHeader() {
  const { visibleDays, isToday } = useCalendar();

  return (
    <View style={styles.row}>
      {/* Spacer that exactly matches the GoalLabel column */}
      <View style={styles.labelSpacer} />

      {visibleDays.map((date) => {
        const today = isToday(date);
        return (
          <View key={date.toISOString()} style={styles.cell}>
            <View style={[styles.dayInner, today && styles.todayInner]}>
              <Text style={[styles.dayNum, today && styles.todayText]}>
                {date.getDate()}
              </Text>
              <Text style={[styles.dayName, today && styles.todayText]}>
                {shortDayName(date)}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: HEADER_HEIGHT,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.bg,
  },
  // Must be exactly LABEL_WIDTH so day columns align with DayCells in GoalRow
  labelSpacer: {
    width: LABEL_WIDTH,
    flexShrink: 0,
  },
  cell: {
    width: CELL_SIZE,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 5,
  },
  dayInner: {
    alignItems: "center",
    paddingHorizontal: 2,
    paddingVertical: 2,
    borderRadius: 4,
    minWidth: 22,
  },
  todayInner: {
    backgroundColor: Colors.black,
    borderRadius: 4,
  },
  dayNum: {
    fontSize: FontSize.xs,
    fontWeight: "600",
    color: Colors.gray600,
    lineHeight: 13,
  },
  dayName: {
    fontSize: 8,
    color: Colors.gray400,
    marginTop: 1,
    textTransform: "uppercase",
    letterSpacing: 0.3,
    lineHeight: 9,
  },
  todayText: {
    color: Colors.white,
  },
});
