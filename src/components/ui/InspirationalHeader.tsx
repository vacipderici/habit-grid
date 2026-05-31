import React from "react";
import { View, Text, StyleSheet, useWindowDimensions } from "react-native";
import { Colors, FontSize, Spacing, MOBILE_BREAKPOINT } from "../../../constants/theme";
import Logo from "./Logo";

export default function InspirationalHeader() {
  const { width } = useWindowDimensions();
  const isMobile  = width < MOBILE_BREAKPOINT;

  return (
    <View style={[styles.container, isMobile && styles.containerMobile]}>
      {/* Title row */}
      <View style={styles.titleRow}>
        <Logo size={isMobile ? 20 : 24} />
        <Text style={[styles.title, isMobile && styles.titleMobile]}>HabitGrid</Text>
      </View>

      {/* Verse */}
      <View style={styles.divider} />
      <View style={styles.quoteBlock}>
        <Text style={styles.verse}>
          "…Ey Rabbim! İlmimi artır de."
        </Text>
        <Text style={styles.verseSource}>— Tâhâ, 20/114</Text>
      </View>

      {/* Hadith */}
      {!isMobile && (
        <>
          <View style={styles.thinDivider} />
          <Text style={styles.hadith}>
            "Bir kimse, ilim elde etmek arzusuyla bir yola girerse, Allah o kişiye cennetin yolunu kolaylaştırır."
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop:        Spacing.lg,
    paddingBottom:     Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor:   Colors.bg,
    gap:               Spacing.xs,
  },
  containerMobile: {
    paddingTop:    Spacing.md,
    paddingBottom: Spacing.sm,
    gap:           2,
  },
  titleRow: {
    flexDirection: "row",
    alignItems:    "center",
    gap:           Spacing.sm,
  },
  title: {
    fontSize:      FontSize.xl,
    fontWeight:    "700",
    color:         Colors.black,
    letterSpacing: -0.5,
  },
  titleMobile: {
    fontSize: FontSize.lg,
  },
  divider: {
    height:          1,
    backgroundColor: Colors.border,
    marginVertical:  Spacing.xs,
  },
  thinDivider: {
    height:          StyleSheet.hairlineWidth,
    backgroundColor: Colors.gray200,
    marginVertical:  2,
  },
  quoteBlock: {
    flexDirection:  "row",
    alignItems:     "baseline",
    flexWrap:       "wrap",
    gap:            Spacing.xs,
  },
  verse: {
    fontSize:      FontSize.sm,
    color:         Colors.gray600,
    fontStyle:     "italic",
    letterSpacing: 0.1,
  },
  verseSource: {
    fontSize: FontSize.xs,
    color:    Colors.gray400,
  },
  hadith: {
    fontSize:      FontSize.xs,
    color:         Colors.gray400,
    lineHeight:    18,
    fontStyle:     "italic",
    paddingBottom: 2,
  },
});
