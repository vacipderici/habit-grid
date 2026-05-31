import React from "react";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants/theme";
import InspirationalHeader from "../../src/components/ui/InspirationalHeader";
import PersonSwitcher from "../../src/components/people/PersonSwitcher";
import MonthNav from "../../src/components/calendar/MonthNav";
import GoalGrid from "../../src/components/goals/GoalGrid";

export default function HabitsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <InspirationalHeader />
      <PersonSwitcher />
      <MonthNav />
      <GoalGrid />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
});
