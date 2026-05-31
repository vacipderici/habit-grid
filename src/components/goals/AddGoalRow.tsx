import React, { useState } from "react";
import {
  View, TextInput, TouchableOpacity, Text, StyleSheet,
} from "react-native";
import {
  Colors, FontSize, LABEL_WIDTH, ROW_HEIGHT, Spacing,
} from "../../../constants/theme";
import { useHabitStore } from "../../store/habitStore";

export default function AddGoalRow() {
  const [editing, setEditing] = useState(false);
  const [value,   setValue]   = useState("");
  const addGoal = useHabitStore((s) => s.addGoal);

  function commit() {
    if (value.trim()) addGoal(value.trim());
    setValue("");
    setEditing(false);
  }

  function cancel() {
    setValue("");
    setEditing(false);
  }

  if (editing) {
    return (
      <View style={styles.editRow}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="Alışkanlık adı…"
          placeholderTextColor={Colors.gray400}
          autoFocus
          onSubmitEditing={commit}
          onBlur={cancel}
          returnKeyType="done"
          style={styles.input}
        />
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => setEditing(true)}
      style={styles.addRow}
      activeOpacity={0.6}
    >
      <Text style={styles.addText}>+ Alışkanlık ekle</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  addRow: {
    height: ROW_HEIGHT,
    paddingLeft: Spacing.lg,
    justifyContent: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.gridLine,
  },
  addText: {
    fontSize: FontSize.sm,
    color: Colors.gray400,
  },
  editRow: {
    height: ROW_HEIGHT,
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.md,
    justifyContent: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.gridLine,
    backgroundColor: Colors.gray50,
  },
  input: {
    fontSize: FontSize.sm,
    color: Colors.black,
    width: LABEL_WIDTH - Spacing.lg - Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.black,
    paddingBottom: 2,
    outlineStyle: "none",
  } as any,
});
