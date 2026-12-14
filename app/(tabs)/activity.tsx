import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { colors, radius, spacing } from "../../src/theme";

export default function ActivityScreen() {
  return (
    <Screen>
      <Text style={styles.kicker}>YOUR ACCOUNT</Text>
      <Text style={styles.title}>Activity</Text>
      <Text style={styles.subtitle}>A clear record of money moving in and out.</Text>
      <View style={styles.card}>
        <Text style={styles.emptyIcon}>≡</Text>
        <Text style={styles.cardTitle}>No transactions yet</Text>
        <Text style={styles.body}>When you request, receive or repay a loan, the details will be recorded here.</Text>
      </View>
      <Text style={styles.footnote}>All amounts and transactions shown in this preview are illustrative.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.8, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 28, fontWeight: "700", marginTop: 4 },
  subtitle: { color: colors.inkMuted, fontSize: 13, marginTop: 5, lineHeight: 19 },
  card: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, padding: spacing.xl, alignItems: "center", marginTop: 18 },
  emptyIcon: { color: colors.forest, fontSize: 28, marginBottom: 12 },
  cardTitle: { color: colors.ink, fontSize: 15, fontWeight: "700" },
  body: { color: colors.inkMuted, fontSize: 12, textAlign: "center", lineHeight: 18, marginTop: 6 },
  footnote: { color: colors.inkMuted, fontSize: 10, marginTop: 10 },
});