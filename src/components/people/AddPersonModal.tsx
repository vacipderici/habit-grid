import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import Modal from "../ui/Modal";
import AppTextInput from "../ui/AppTextInput";
import Button from "../ui/Button";
import { useHabitStore } from "../../store/habitStore";
import { Spacing } from "../../../constants/theme";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function AddPersonModal({ visible, onClose }: Props) {
  const [name, setName] = useState("");
  const addPerson = useHabitStore((s) => s.addPerson);

  function handleAdd() {
    if (!name.trim()) return;
    addPerson(name.trim());
    setName("");
    onClose();
  }

  function handleClose() {
    setName("");
    onClose();
  }

  return (
    <Modal visible={visible} title="Add person" onClose={handleClose}>
      <AppTextInput
        value={name}
        onChangeText={setName}
        placeholder="Name"
        onSubmitEditing={handleAdd}
        autoFocus
      />
      <View style={styles.actions}>
        <Button label="Cancel" variant="ghost" onPress={handleClose} style={styles.btn} />
        <Button label="Add" variant="primary" onPress={handleAdd} disabled={!name.trim()} style={styles.btn} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  btn: {
    flex: 1,
  },
});
