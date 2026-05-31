import { Link, Stack } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { Colors, FontSize, Spacing } from "../constants/theme";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Not found" }} />
      <View style={styles.container}>
        <Text style={styles.text}>Page not found.</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Go home</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  text: { fontSize: FontSize.md, color: Colors.black, marginBottom: Spacing.md },
  link: {},
  linkText: { fontSize: FontSize.md, color: Colors.black, textDecorationLine: "underline" },
});
