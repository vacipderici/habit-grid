import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import { Colors, FontSize } from "../../constants/theme";

function TabDot({ focused }: { focused: boolean }) {
  return (
    <View
      style={{
        width: 5,
        height: 5,
        borderRadius: 3,
        backgroundColor: focused ? Colors.black : "transparent",
        borderWidth: 1,
        borderColor: focused ? Colors.black : Colors.gray300,
        marginBottom: 2,
      }}
    />
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.black,
        tabBarInactiveTintColor: Colors.gray400,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 52,
          paddingBottom: 6,
        },
        tabBarLabelStyle: {
          fontSize: FontSize.xs,
          fontWeight: "500",
        },
        tabBarIcon: ({ focused }) => <TabDot focused={focused} />,
      }}
    >
      <Tabs.Screen name="index"    options={{ title: "Alışkanlıklar" }} />
      <Tabs.Screen name="stats"    options={{ title: "İstatistik"   }} />
      <Tabs.Screen name="settings" options={{ title: "Ayarlar"      }} />
    </Tabs>
  );
}
