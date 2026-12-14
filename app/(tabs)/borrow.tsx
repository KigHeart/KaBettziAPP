import { Pressable, StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { colors, radius, spacing } from "../../src/theme";

export default function BorrowScreen() {
  return (
    <Screen>
      <Text style={styles.kicker}>BORROWING</Text>
      <Text style={styles.title}>A loan should make sense.</Text>
      <Text style={styles.subtitle}>Understand the amount, total cost and repayment date before you commit.</Text>
      <View style={styles.card}>
        <Text style={styles.label}>LOAN REQUESTS</Text>
        <Text style={styles.amount}>Not available yet</Text>
        <Text style={styles.body}>The borrowing flow will be enabled after eligibility, affordability and regulatory requirements are implemented.</Text>
        <View style={styles.rule} />
        <Text style={styles.label}>BEFORE YOU BORROW</Text>
        <Text style={styles.point}>01  Check that repayment fits your budget.</Text>
        <Text style={styles.point}>02  Read every fee and term.</Text>
        <Text style={styles.point}>03  Never borrow to fund gambling.</Text>
      </View>
      <Pressable style={styles.button} accessibilityRole="button">
        <Text style={styles.buttonText}>Borrowing guide</Text>
      </Pressable>
      <Text style={styles.footnote}>Prototype only. No loan applications or disbursements are processed.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.8, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 28, fontWeight: "700", lineHeight: 34, marginTop: 5, maxWidth: 300 },
  subtitle: { color: colors.inkMuted, fontSize: 13, lineHeight: 20, marginTop: 7 },
  card: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, padding: spacing.lg, marginTop: 16, gap: 10 },
  label: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.3, fontWeight: "800" },
  amount: { color: colors.ink, fontSize: 19, fontWeight: "700" },
  body: { color: colors.inkMuted, fontSize: 12, lineHeight: 18 },
  rule: { height: 1, backgroundColor: colors.line, marginVertical: 5 },
  point: { color: colors.ink, fontSize: 12, lineHeight: 19 },
  button: { backgroundColor: colors.forest, borderRadius: radius.md, paddingVertical: 15, alignItems: "center" },
  buttonText: { color: colors.white, fontSize: 13, fontWeight: "700" },
  footnote: { color: colors.inkMuted, fontSize: 10, lineHeight: 15, textAlign: "center" },
});