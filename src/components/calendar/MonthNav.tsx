import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Colors, FontSize, Spacing } from "../../../constants/theme";
import { useCalendar } from "../../hooks/useCalendar";

export default function MonthNav() {
  const {
    monthLabel,
    isMobile,
    weekRangeLabel,
    canPrevWeek,
    canNextWeek,
    prevMonth,
    nextMonth,
    prevWeek,
    nextWeek,
  } = useCalendar();

  const onPrev = isMobile ? prevWeek  : prevMonth;
  const onNext = isMobile ? nextWeek  : nextMonth;
  const prevDisabled = isMobile && !canPrevWeek;
  const nextDisabled = isMobile && !canNextWeek;

  return (
    <View style={styles.row}>
      <TouchableOpacity
        onPress={onPrev}
        disabled={prevDisabled}
        hitSlop={12}
        style={[styles.arrow, prevDisabled && styles.arrowDisabled]}
      >
        <Text style={styles.arrowText}>‹</Text>
      </TouchableOpacity>

      <View style={styles.center}>
        <Text style={styles.month}>{monthLabel}</Text>
        {isMobile && weekRangeLabel ? (
          <Text style={styles.weekRange}>{weekRangeLabel}. günler</Text>
        ) : null}
      </View>

      <TouchableOpacity
        onPress={onNext}
        disabled={nextDisabled}
        hitSlop={12}
        style={[styles.arrow, nextDisabled && styles.arrowDisabled]}
      >
        <Text style={styles.arrowText}>›</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.bg,
  },
  arrow: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  arrowDisabled: {
    opacity: 0.2,
  },
  arrowText: {
    fontSize: 24,
    color: Colors.black,
    lineHeight: 28,
  },
  center: {
    alignItems: "center",
  },
  month: {
    fontSize: FontSize.md,
    fontWeight: "600",
    color: Colors.black,
    letterSpacing: -0.2,
  },
  weekRange: {
    fontSize: FontSize.xs,
    color: Colors.gray500,
    marginTop: 1,
  },
});
