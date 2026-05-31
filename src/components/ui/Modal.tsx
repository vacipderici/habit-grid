import React from "react";
import {
  Modal as RNModal,
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../../constants/theme";

interface Props {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ visible, title, onClose, children }: Props) {
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.center}
      >
        <View style={styles.sheet}>
          <Text style={styles.title}>{title}</Text>
          {children}
        </View>
      </KeyboardAvoidingView>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    // pointerEvents moved to style prop (deprecated as JSX prop)
    pointerEvents: "box-none",
  } as any,
  sheet: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    width: 320,
    gap: Spacing.md,
    // boxShadow replaces deprecated shadow* props on web
    boxShadow: "0px 4px 12px rgba(0,0,0,0.12)",
    elevation: 8,
  } as any,
  title: {
    fontSize: FontSize.lg,
    fontWeight: "600",
    color: Colors.black,
    marginBottom: Spacing.sm,
  },
});
