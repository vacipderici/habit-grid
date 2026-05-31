import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, FontSize, Spacing } from "../../constants/theme";
import PersonSwitcher from "../../src/components/people/PersonSwitcher";
import MonthNav from "../../src/components/calendar/MonthNav";
import GoalGrid from "../../src/components/goals/GoalGrid";

export default function HabitsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Text style={styles.appName}>HabitGrid</Text>
      </View>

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
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.bg,
  },
  appName: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.black,
    letterSpacing: -0.5,
  },
});
