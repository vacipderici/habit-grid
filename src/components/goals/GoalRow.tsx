import React from "react";
import { View, StyleSheet } from "react-native";
import { Colors, ROW_HEIGHT } from "../../../constants/theme";
import GoalLabel from "./GoalLabel";
import DayCell from "../grid/DayCell";
import { useCalendar } from "../../hooks/useCalendar";

interface Props {
  goalId: string;
  title:  string;
}

export default function GoalRow({ goalId, title }: Props) {
  const { visibleDays, isToday } = useCalendar();

  return (
    <View style={styles.row}>
      <GoalLabel goalId={goalId} title={title} />
      {visibleDays.map((date) => (
        <DayCell
          key={date.toISOString()}
          goalId={goalId}
          date={date}
          isToday={isToday(date)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    height: ROW_HEIGHT,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.gridLine,
    backgroundColor: Colors.white,
  },
});
