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
        <Text style={[styles.title, isMobile && styles.titleMobile]}>
          Alışkanlık Takip Edici
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Verse */}
      <View style={styles.quoteBlock}>
        <Text style={styles.verse}>"…Ey Rabbim! İlmimi artır de."</Text>
        <Text style={styles.verseSource}>— Tâhâ, 20/114</Text>
      </View>

      <View style={styles.thinDivider} />

      {/* Hadith — always visible on all screen sizes */}
      <View style={styles.hadithBlock}>
        <Text style={styles.hadith}>
          "Bir kimse, ilim elde etmek arzusuyla bir yola girerse, Allah o kişiye cennetin yolunu kolaylaştırır."
        </Text>
        <Text style={styles.hadithSource}>Hadis-i Şerif</Text>
      </View>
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
    paddingTop:    Spacing.sm,
    paddingBottom: Spacing.sm,
    gap:           3,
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
    fontSize: FontSize.md,
  },
  divider: {
    height:          1,
    backgroundColor: Colors.border,
    marginVertical:  2,
  },
  thinDivider: {
    height:          StyleSheet.hairlineWidth,
    backgroundColor: Colors.gray200,
    marginVertical:  2,
  },
  quoteBlock: {
    flexDirection: "row",
    alignItems:    "baseline",
    flexWrap:      "wrap",
    gap:           Spacing.xs,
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
  hadithBlock: {
    flexDirection: "row",
    alignItems:    "baseline",
    flexWrap:      "wrap",
    gap:           Spacing.xs,
  },
  hadith: {
    fontSize:   FontSize.xs,
    color:      Colors.gray400,
    lineHeight: 17,
    fontStyle:  "italic",
    flexShrink: 1,
  },
  hadithSource: {
    fontSize:   FontSize.xs,
    color:      Colors.gray300,
    fontWeight: "500",
  },
});
