import React, { useState } from "react";
import { View, Text, TouchableOpacity, Platform, StyleSheet } from "react-native";
import { Colors, FontSize, LABEL_WIDTH, ROW_HEIGHT, Spacing } from "../../../constants/theme";
import { useHabitStore } from "../../store/habitStore";

interface Props {
  goalId: string;
  title:  string;
}

export default function GoalLabel({ goalId, title }: Props) {
  const deleteGoal   = useHabitStore((s) => s.deleteGoal);
  const [hovered, setHovered] = useState(false);
  const [longPressed, setLongPressed] = useState(false);

  const showDelete = hovered || longPressed;

  return (
    <View
      style={styles.wrap}
      // Web hover support via React Native Web's onMouseEnter/onMouseLeave
      {...(Platform.OS === "web"
        ? {
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => { setHovered(false); },
          }
        : {})}
    >
      <TouchableOpacity
        onLongPress={() => setLongPressed((v) => !v)}
        onPress={() => longPressed && setLongPressed(false)}
        activeOpacity={1}
        style={styles.labelTouch}
      >
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
      </TouchableOpacity>

      {showDelete && (
        <TouchableOpacity
          onPress={() => deleteGoal(goalId)}
          hitSlop={8}
          style={styles.deleteBtn}
        >
          <Text style={styles.deleteX}>×</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: LABEL_WIDTH,
    height: ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.xs,
    flexShrink: 0,
  },
  labelTouch: {
    flex: 1,
  },
  title: {
    fontSize: FontSize.sm,
    color: Colors.gray600,
    lineHeight: 17,
  },
  deleteBtn: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteX: {
    fontSize: 18,
    color: Colors.danger,
    fontWeight: "400",
    lineHeight: 20,
  },
});
