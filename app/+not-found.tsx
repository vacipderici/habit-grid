import { Link, Stack } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { Colors, FontSize, Spacing } from "../constants/theme";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Sayfa bulunamadı" }} />
      <View style={styles.container}>
        <Text style={styles.text}>Sayfa bulunamadı.</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Ana sayfaya dön</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  text:      { fontSize: FontSize.md, color: Colors.black, marginBottom: Spacing.md },
  link:      {},
  linkText:  { fontSize: FontSize.md, color: Colors.black, textDecorationLine: "underline" },
});
