import { Tabs } from "expo-router";
import { Text } from "react-native";
import { colors } from "../../src/theme";

const tabs = [
  { name: "index", title: "Home", symbol: "⌂" },
  { name: "activity", title: "Activity", symbol: "↗" },
  { name: "borrow", title: "Borrow", symbol: "+" },
  { name: "account", title: "Account", symbol: "○" },
] as const;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.forest,
        tabBarInactiveTintColor: colors.inkMuted,
        tabBarStyle: {
          height: 70,
          paddingTop: 9,
          paddingBottom: 10,
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
          elevation: 0,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 21, lineHeight: 24 }}>{tab.symbol}</Text>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}