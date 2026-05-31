import React from "react";
import { TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { Colors, Radius } from "../../../constants/theme";

interface Props {
  onPress: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
  hitSlop?: number;
}

export default function IconButton({ onPress, children, style, hitSlop = 8 }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      hitSlop={hitSlop}
      style={[styles.btn, style]}
      activeOpacity={0.6}
    >
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.sm,
    padding: 4,
  },
});
