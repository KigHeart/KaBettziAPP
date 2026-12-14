import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { colors, radius, spacing } from "../../src/theme";

const rows = ["Personal details", "Verification", "Notifications", "Help and support", "Responsible use", "Privacy and security"];

export default function AccountScreen() {
  return (
    <Screen>
      <Text style={styles.kicker}>SETTINGS</Text>
      <Text style={styles.title}>Your account</Text>
      <View style={styles.profile}>
        <View style={styles.avatar}><Text style={styles.avatarText}>K</Text></View>
        <View><Text style={styles.name}>Welcome to KaBetzi</Text><Text style={styles.phone}>Set up your profile to get started</Text></View>
      </View>
      <View style={styles.list}>
        {rows.map((row, index) => (
          <View key={row} style={[styles.row, index === rows.length - 1 && { borderBottomWidth: 0 }]}>
            <Text style={styles.rowText}>{row}</Text>
            <Text style={styles.chevron}>›</Text>
          </View>
        ))}
      </View>
      <Text style={styles.version}>KABETZI · VERSION 0.1.0</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.8, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 28, fontWeight: "700", marginTop: 4 },
  profile: { flexDirection: "row", alignItems: "center", gap: 13, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, padding: spacing.md, marginTop: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.sage, alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.forest, fontSize: 18, fontWeight: "700" },
  name: { color: colors.ink, fontSize: 14, fontWeight: "700" },
  phone: { color: colors.inkMuted, fontSize: 11, marginTop: 4 },
  list: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, paddingHorizontal: spacing.md },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.line },
  rowText: { color: colors.ink, fontSize: 13, fontWeight: "500" },
  chevron: { color: colors.inkMuted, fontSize: 22 },
  version: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.3, textAlign: "center", marginTop: 5 },
});