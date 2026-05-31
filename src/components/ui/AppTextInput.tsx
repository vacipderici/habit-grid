import React from "react";
import { TextInput, StyleSheet, TextStyle } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../../constants/theme";

interface Props {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  onSubmitEditing?: () => void;
  autoFocus?: boolean;
  style?: TextStyle;
}

export default function AppTextInput({
  value,
  onChangeText,
  placeholder,
  onSubmitEditing,
  autoFocus,
  style,
}: Props) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Colors.gray400}
      onSubmitEditing={onSubmitEditing}
      autoFocus={autoFocus}
      returnKeyType="done"
      style={[styles.input, style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    fontSize: FontSize.md,
    color: Colors.black,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.white,
  },
});
