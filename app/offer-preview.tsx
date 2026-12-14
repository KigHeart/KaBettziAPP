import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Screen } from "../src/components/Screen";
import { colors, radius, spacing } from "../src/theme";

function money(value: number) {
  return value.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function OfferPreviewScreen() {
  const params = useLocalSearchParams<{ principal?: string; remainder?: string }>();
  const principal = Number(params.principal);
  const remainder = Number(params.remainder);
  const [feeText, setFeeText] = useState("0.00");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const fee = Number(feeText);
  const valid = Number.isFinite(principal) && principal > 0 && /^\\d+(\\.\\d{1,2})?$/.test(feeText.trim()) && Number.isFinite(fee) && fee >= 0;
  const total = principal + (valid ? fee : 0);
  const dateValid = /^\\d{4}-\\d{2}-\\d{2}$/.test(dueDate) && !Number.isNaN(Date.parse(dueDate)) && new Date(dueDate).toISOString().slice(0, 10) === dueDate;

  function reviewDisclosure() {
    if (!valid || !dateValid) {
      setError("Enter a non-negative fee and a valid due date in YYYY-MM-DD format.");
      return;
    }
    setError("");
    router.push({ pathname: "/offer-disclosure", params: { principal: String(principal), fee: String(fee), dueDate, remainder: String(remainder) } });
  }

  return (
    <Screen>
      <Text style={styles.kicker}>STEP 2 · COST DISCLOSURE</Text>
      <Text style={styles.title}>See the full cost before deciding.</Text>
      <Text style={styles.subtitle}>This is a disclosure-design preview, not a real loan offer. Enter sample terms to see how costs should be presented.</Text>
      <View style={styles.card}>
        <Text style={styles.sectionLabel}>ILLUSTRATIVE TERMS</Text>
        <View style={styles.row}><Text style={styles.label}>Amount requested</Text><Text style={styles.value}>KSh {valid ? money(principal) : "—"}</Text></View>
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Illustrative total fee (KSh)</Text>
          <TextInput accessibilityLabel="Illustrative total fee in Kenyan shillings" value={feeText} onChangeText={(v) => { setFeeText(v); setError(""); }} keyboardType="decimal-pad" style={styles.input} placeholder="0.00" placeholderTextColor={colors.inkMuted} />
        </View>
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Repayment due date</Text>
          <TextInput accessibilityLabel="Repayment due date" value={dueDate} onChangeText={(v) => { setDueDate(v); setError(""); }} style={styles.input} placeholder="YYYY-MM-DD" placeholderTextColor={colors.inkMuted} maxLength={10} />
        </View>
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>TOTAL TO REPAY</Text>
          <Text style={styles.total}>KSh {valid ? money(total) : "—"}</Text>
          <Text style={styles.totalCaption}>Principal plus the illustrative fee entered above.</Text>
        </View>
      </View>
      <View style={styles.budgetCard}>
        <Text style={styles.sectionLabel}>BUDGET CONTEXT</Text>
        <Text style={styles.budgetText}>Monthly unallocated amount: KSh {Number.isFinite(remainder) ? money(remainder) : "—"}</Text>
        <Text style={styles.budgetNote}>This is not a monthly repayment capacity calculation. The due date, payment frequency and other obligations must be assessed before any real offer.</Text>
      </View>
      {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
      <Pressable accessibilityRole="button" onPress={reviewDisclosure} style={({ pressed }) => [styles.button, pressed && styles.pressed]}><Text style={styles.buttonText}>Review disclosure example</Text></Pressable>
      <Text style={styles.footnote}>No lender, interest rate, fees or repayment terms are supplied by KaBetzi. All sample values are user-entered and remain local to this session.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.7, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 27, lineHeight: 33, fontWeight: "700", marginTop: 4 },
  subtitle: { color: colors.inkMuted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  card: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, padding: spacing.md, gap: 14 },
  sectionLabel: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  label: { color: colors.ink, fontSize: 11 },
  value: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  fieldGroup: { gap: 6 },
  fieldLabel: { color: colors.ink, fontSize: 11, fontWeight: "700" },
  input: { backgroundColor: colors.canvas, borderColor: colors.line, borderWidth: 1, borderRadius: radius.sm, color: colors.ink, paddingHorizontal: 12, paddingVertical: 12, fontSize: 13 },
  totalBox: { backgroundColor: colors.forest, borderRadius: radius.md, padding: spacing.md, gap: 6 },
  totalLabel: { color: "#D4E1D5", fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  total: { color: colors.white, fontSize: 26, fontWeight: "800" },
  totalCaption: { color: "#D4E1D5", fontSize: 10 },
  budgetCard: { backgroundColor: colors.sage, borderRadius: radius.md, padding: spacing.md, gap: 8 },
  budgetText: { color: colors.forestDeep, fontSize: 12, fontWeight: "700" },
  budgetNote: { color: colors.forest, fontSize: 10, lineHeight: 15 },
  error: { color: colors.danger, fontSize: 11 },
  button: { backgroundColor: colors.forest, borderRadius: radius.md, paddingVertical: 15, alignItems: "center" },
  pressed: { backgroundColor: colors.forestDeep, opacity: 0.9 },
  buttonText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  footnote: { color: colors.inkMuted, fontSize: 10, lineHeight: 15, textAlign: "center" },
});