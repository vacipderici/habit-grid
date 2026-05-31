import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../constants/theme";

interface Props {
  size?: number;
}

export default function Logo({ size = 22 }: Props) {
  const badgeSize = Math.round(size * 0.48);

  return (
    <View style={styles.wrapper}>
      <Ionicons name="book-outline" size={size} color={Colors.black} />
      <View
        style={[
          styles.badge,
          {
            width:        badgeSize,
            height:       badgeSize,
            borderRadius: badgeSize / 2,
            bottom:       -2,
            right:        -4,
          },
        ]}
      >
        <Text style={[styles.check, { fontSize: badgeSize * 0.62, lineHeight: badgeSize }]}>
          ✓
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
  },
  badge: {
    position:        "absolute",
    backgroundColor: Colors.black,
    alignItems:      "center",
    justifyContent:  "center",
  },
  check: {
    color:      Colors.white,
    fontWeight: "700",
    textAlign:  "center",
  },
});
