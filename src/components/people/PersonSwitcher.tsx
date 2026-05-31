import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../../constants/theme";
import { useHabitStore } from "../../store/habitStore";
import PersonTab from "./PersonTab";
import AddPersonModal from "./AddPersonModal";

export default function PersonSwitcher() {
  const { people, activePeopleId } = useHabitStore();
  const [addModalVisible,  setAddModalVisible]  = useState(false);
  const [editingPerson,    setEditingPerson]     = useState<{ id: string; name: string } | undefined>();

  function handleEdit(id: string) {
    const person = people.find((p) => p.id === id);
    if (person) setEditingPerson({ id: person.id, name: person.name });
  }

  function handleCloseModal() {
    setAddModalVisible(false);
    setEditingPerson(undefined);
  }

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
            onEdit={handleEdit}
          />
        ))}

        <TouchableOpacity
          onPress={() => setAddModalVisible(true)}
          style={styles.addBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.addLabel}>+ Kişi Ekle</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add person modal */}
      <AddPersonModal
        visible={addModalVisible}
        onClose={handleCloseModal}
      />

      {/* Edit person modal */}
      <AddPersonModal
        visible={!!editingPerson}
        onClose={handleCloseModal}
        editingPerson={editingPerson}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth:  1,
    borderBottomColor:  Colors.border,
    backgroundColor:    Colors.bg,
  },
  scroll: {
    paddingHorizontal: Spacing.lg,
    paddingVertical:   Spacing.sm,
    alignItems:        "center",
  },
  addBtn: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical:   Spacing.xs,
    borderRadius:      Radius.round,
    borderWidth:       1,
    borderColor:       Colors.gray300,
  },
  addLabel: {
    fontSize: FontSize.sm,
    color:    Colors.gray500,
  },
});
