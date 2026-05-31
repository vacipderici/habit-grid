import React from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../../constants/theme";

interface Props {
  label: string;
  onPress: () => void;
  variant?: "primary" | "ghost" | "danger";
  style?: ViewStyle;
  disabled?: boolean;
}

export default function Button({ label, onPress, variant = "primary", style, disabled }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.base,
        variant === "primary" && styles.primary,
        variant === "ghost" && styles.ghost,
        variant === "danger" && styles.danger,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === "primary" && styles.labelPrimary,
          variant === "ghost" && styles.labelGhost,
          variant === "danger" && styles.labelDanger,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: Colors.black,
  },
  ghost: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  danger: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: Colors.danger,
  },
  disabled: {
    opacity: 0.4,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: "500",
  },
  labelPrimary: {
    color: Colors.white,
  },
  labelGhost: {
    color: Colors.black,
  },
  labelDanger: {
    color: Colors.danger,
  },
});
