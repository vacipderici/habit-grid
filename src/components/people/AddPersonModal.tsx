import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import Modal from "../ui/Modal";
import AppTextInput from "../ui/AppTextInput";
import Button from "../ui/Button";
import { useHabitStore } from "../../store/habitStore";
import { Spacing } from "../../../constants/theme";

interface Props {
  visible:        boolean;
  onClose:        () => void;
  editingPerson?: { id: string; name: string };
}

export default function AddPersonModal({ visible, onClose, editingPerson }: Props) {
  const [name, setName]     = useState("");
  const addPerson           = useHabitStore((s) => s.addPerson);
  const updatePerson        = useHabitStore((s) => s.updatePerson);
  const isEditing           = !!editingPerson;

  useEffect(() => {
    if (visible) setName(editingPerson?.name ?? "");
  }, [visible, editingPerson]);

  function handleSubmit() {
    if (!name.trim()) return;
    if (isEditing) {
      updatePerson(editingPerson!.id, name.trim());
    } else {
      addPerson(name.trim());
    }
    setName("");
    onClose();
  }

  function handleClose() {
    setName("");
    onClose();
  }

  return (
    <Modal
      visible={visible}
      title={isEditing ? "Kişiyi Düzenle" : "Kişi Ekle"}
      onClose={handleClose}
    >
      <AppTextInput
        value={name}
        onChangeText={setName}
        placeholder="İsim"
        onSubmitEditing={handleSubmit}
        autoFocus
      />
      <View style={styles.actions}>
        <Button label="İptal"  variant="ghost"   onPress={handleClose}  style={styles.btn} />
        <Button
          label={isEditing ? "Kaydet" : "Ekle"}
          variant="primary"
          onPress={handleSubmit}
          disabled={!name.trim()}
          style={styles.btn}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap:           Spacing.sm,
    marginTop:     Spacing.xs,
  },
  btn: {
    flex: 1,
  },
});
