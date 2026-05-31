import React, { useMemo } from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { Colors, CELL_SIZE } from "../../../constants/theme";
import { useHabitStore } from "../../store/habitStore";
import { checkKey } from "../../utils/dateUtils";

interface Props {
  goalId:  string;
  date:    Date;
  isToday: boolean;
}

export default function DayCell({ goalId, date, isToday }: Props) {
  const key         = useMemo(() => checkKey(goalId, date), [goalId, date]);
  const checked     = useHabitStore((s) => !!s.checks[key]);
  const toggleCheck = useHabitStore((s) => s.toggleCheck);

  return (
    <TouchableOpacity
      onPress={() => toggleCheck(goalId, date)}
      activeOpacity={0.5}
      style={[styles.cell, isToday && styles.todayCell]}
    >
      <View style={[styles.box, checked && styles.checkedBox]}>
        {checked && <Text style={styles.tick}>✓</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  todayCell: {
    backgroundColor: Colors.todayBg,
  },
  box: {
    width: 15,
    height: 15,
    borderWidth: 1,
    borderColor: Colors.gray300,
    borderRadius: 2,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  checkedBox: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  tick: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 12,
    marginTop: 1,
  },
});
