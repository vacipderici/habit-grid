import React, { useState } from "react";
import { View, Text, TouchableOpacity, Platform, StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../../constants/theme";
import { useHabitStore } from "../../store/habitStore";

interface Props {
  id:       string;
  name:     string;
  isActive: boolean;
  onEdit:   (id: string) => void;
}

export default function PersonTab({ id, name, isActive, onEdit }: Props) {
  const { setActivePerson, deletePerson, people } = useHabitStore();
  const [hovered,  setHovered]  = useState(false);
  const [longPeek, setLongPeek] = useState(false);
  const canDelete  = people.length > 1;
  const showActions = canDelete && (hovered || longPeek);

  return (
    <TouchableOpacity
      onPress={() => { setActivePerson(id); setLongPeek(false); }}
      onLongPress={() => canDelete && setLongPeek((v) => !v)}
      activeOpacity={0.75}
      style={[styles.tab, isActive && styles.activeTab]}
      {...(Platform.OS === "web"
        ? {
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => setHovered(false),
          }
        : {})}
    >
      <Text style={[styles.name, isActive && styles.activeName]} numberOfLines={1}>
        {name}
      </Text>

      {showActions && (
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={(e) => { e.stopPropagation?.(); onEdit(id); }}
            hitSlop={4}
            style={styles.actionBtn}
          >
            <Text style={[styles.editIcon, isActive && styles.editIconActive]}>✎</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={(e) => { e.stopPropagation?.(); deletePerson(id); }}
            hitSlop={4}
            style={styles.actionBtn}
          >
            <Text style={[styles.deleteX, isActive && styles.deleteXActive]}>×</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tab: {
    flexDirection:   "row",
    alignItems:      "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius:    Radius.round,
    borderWidth:     1,
    borderColor:     Colors.border,
    backgroundColor: Colors.white,
    gap:             Spacing.xs,
    marginRight:     Spacing.sm,
  },
  activeTab: {
    backgroundColor: Colors.black,
    borderColor:     Colors.black,
  },
  name: {
    fontSize:   FontSize.sm,
    color:      Colors.gray600,
    fontWeight: "500",
    maxWidth:   90,
  },
  activeName: {
    color: Colors.white,
  },
  actions: {
    flexDirection: "row",
    alignItems:    "center",
    gap:           2,
  },
  actionBtn: {
    width:           18,
    height:          18,
    alignItems:      "center",
    justifyContent:  "center",
  },
  editIcon: {
    fontSize:   13,
    color:      Colors.gray500,
    fontWeight: "400",
    lineHeight: 15,
  },
  editIconActive: {
    color: "#aaa",
  },
  deleteX: {
    fontSize:   16,
    color:      Colors.danger,
    fontWeight: "400",
    lineHeight: 17,
  },
  deleteXActive: {
    color: "#ff8080",
  },
});
