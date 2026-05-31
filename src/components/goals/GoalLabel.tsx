import React, { useState } from "react";
import { View, Text, TouchableOpacity, Platform, StyleSheet } from "react-native";
import { Colors, FontSize, LABEL_WIDTH, ROW_HEIGHT, Spacing } from "../../../constants/theme";
import { useHabitStore } from "../../store/habitStore";

interface Props {
  goalId:  string;
  title:   string;
  isFirst: boolean;
  isLast:  boolean;
}

export default function GoalLabel({ goalId, title, isFirst, isLast }: Props) {
  const deleteGoal   = useHabitStore((s) => s.deleteGoal);
  const moveGoalUp   = useHabitStore((s) => s.moveGoalUp);
  const moveGoalDown = useHabitStore((s) => s.moveGoalDown);
  const [hovered,     setHovered]     = useState(false);
  const [longPressed, setLongPressed] = useState(false);

  const showDelete = hovered || longPressed;

  return (
    <View
      style={styles.wrap}
      {...(Platform.OS === "web"
        ? {
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => setHovered(false),
          }
        : {})}
    >
      {/* Move up / down — always visible, works on mobile & desktop */}
      <View style={styles.moveCol}>
        <TouchableOpacity
          onPress={() => moveGoalUp(goalId)}
          disabled={isFirst}
          hitSlop={4}
          style={[styles.moveBtn, isFirst && styles.moveBtnDisabled]}
        >
          <Text style={styles.moveArrow}>▲</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => moveGoalDown(goalId)}
          disabled={isLast}
          hitSlop={4}
          style={[styles.moveBtn, isLast && styles.moveBtnDisabled]}
        >
          <Text style={styles.moveArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <TouchableOpacity
        onLongPress={() => setLongPressed((v) => !v)}
        onPress={() => longPressed && setLongPressed(false)}
        activeOpacity={1}
        style={styles.labelTouch}
      >
        <Text style={styles.titleText} numberOfLines={2}>
          {title}
        </Text>
      </TouchableOpacity>

      {/* Delete — hover / long-press only */}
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
    width:          LABEL_WIDTH,
    height:         ROW_HEIGHT,
    flexDirection:  "row",
    alignItems:     "center",
    paddingLeft:    Spacing.xs,
    paddingRight:   Spacing.xs,
    flexShrink:     0,
  },
  moveCol: {
    width:          14,
    height:         ROW_HEIGHT,
    flexDirection:  "column",
    alignItems:     "center",
    justifyContent: "center",
    gap:            0,
    flexShrink:     0,
  },
  moveBtn: {
    width:          14,
    height:         14,
    alignItems:     "center",
    justifyContent: "center",
  },
  moveBtnDisabled: {
    opacity: 0.15,
  },
  moveArrow: {
    fontSize:   8,
    color:      Colors.gray400,
    lineHeight: 10,
    textAlign:  "center",
  },
  labelTouch: {
    flex:        1,
    paddingLeft: 4,
    justifyContent: "center",
  },
  titleText: {
    fontSize:   FontSize.sm,
    color:      Colors.gray600,
    lineHeight: 17,
  },
  deleteBtn: {
    width:          20,
    height:         20,
    alignItems:     "center",
    justifyContent: "center",
    flexShrink:     0,
  },
  deleteX: {
    fontSize:   18,
    color:      Colors.danger,
    fontWeight: "400",
    lineHeight: 20,
  },
});
