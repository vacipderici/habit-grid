import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../../constants/theme";
import { useHabitStore } from "../../store/habitStore";
import PersonTab from "./PersonTab";
import AddPersonModal from "./AddPersonModal";

export default function PersonSwitcher() {
  const { people, activePeopleId } = useHabitStore();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {people.map((p) => (
          <PersonTab
            key={p.id}
            id={p.id}
            name={p.name}
            isActive={p.id === activePeopleId}
          />
        ))}

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={styles.addBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.addLabel}>+ Person</Text>
        </TouchableOpacity>
      </ScrollView>

      <AddPersonModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.bg,
  },
  scroll: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    alignItems: "center",
  },
  addBtn: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.round,
    borderWidth: 1,
    borderColor: Colors.gray300,
  },
  addLabel: {
    fontSize: FontSize.sm,
    color: Colors.gray500,
  },
});
