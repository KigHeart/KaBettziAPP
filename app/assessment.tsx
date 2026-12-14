import { useMemo, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Screen } from "../src/components/Screen";
import { colors, radius, spacing } from "../src/theme";

function parseMoney(value: string) {
  const normalized = value.replace(/,/g, "").trim();
  if (!normalized || !/^\\d+(\\.\\d{1,2})?$/.test(normalized)) return null;
  const amount = Number(normalized);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

function Field({ label, value, onChangeText, placeholder }: { label: string; value: string; onChangeText: (value: string) => void; placeholder: string }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWrap}><Text style={styles.currency}>KSh</Text><TextInput accessibilityLabel={label} value={value} onChangeText={onChangeText} keyboardType="decimal-pad" placeholder={placeholder} placeholderTextColor={colors.inkMuted} style={styles.input} maxLength={14} /></View>
    </View>
  );
}

export default function AssessmentScreen() {
  const params = useLocalSearchParams<{ amount?: string }>();
  const principal = Number(params.amount);
  const [income, setIncome] = useState("");
  const [essentials, setEssentials] = useState("");
  const [debt, setDebt] = useState("");
  const [other, setOther] = useState("");
  const [error, setError] = useState("");
  const result = useMemo(() => {
    const values = [income, essentials, debt, other].map(parseMoney);
    if (values.some((value) => value === null)) return null;
    const [monthlyIncome, essentialCosts, debtPayments, otherCommitments] = values as number[];
    return { monthlyIncome, outgoings: essentialCosts + debtPayments + otherCommitments, remainder: monthlyIncome - essentialCosts - debtPayments - otherCommitments };
  }, [income, essentials, debt, other]);
  const validPrincipal = Number.isFinite(principal) && principal > 0;

  function continueToOffer() {
    if (!validPrincipal || !result || result.monthlyIncome <= 0) {
      setError("Complete all four fields with valid amounts. Monthly income must be greater than zero.");
      return;
    }
    router.push({ pathname: "/offer-preview", params: { principal: String(principal), remainder: String(result.remainder) } });
  }

  return (
    <Screen>
      <Text style={styles.kicker}>STEP 1 · AFFORDABILITY</Text>
      <Text style={styles.title}>Understand your monthly commitments.</Text>
      <Text style={styles.subtitle}>Enter approximate monthly amounts. This local calculation is a budgeting illustration, not a credit score or lending decision.</Text>
      <View style={styles.principalCard}><Text style={styles.cardLabel}>REQUEST AMOUNT</Text><Text style={styles.principal}>KSh {validPrincipal ? principal.toLocaleString("en-KE", { maximumFractionDigits: 2 }) : "—"}</Text></View>
      <View style={styles.card}>
        <Field label="Monthly take-home income" value={income} onChangeText={(v) => { setIncome(v); setError(""); }} placeholder="e.g. 45,000" />
        <Field label="Essential monthly costs" value={essentials} onChangeText={(v) => { setEssentials(v); setError(""); }} placeholder="e.g. 20,000" />
        <Field label="Existing monthly debt payments" value={debt} onChangeText={(v) => { setDebt(v); setError(""); }} placeholder="e.g. 5,000" />
        <Field label="Other monthly commitments" value={other} onChangeText={(v) => { setOther(v); setError(""); }} placeholder="e.g. 3,000" />
      </View>
      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.cardLabel}>MONTHLY BUDGET SNAPSHOT</Text>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Income</Text><Text style={styles.resultValue}>KSh {result.monthlyIncome.toLocaleString("en-KE")}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Listed commitments</Text><Text style={styles.resultValue}>KSh {result.outgoings.toLocaleString("en-KE")}</Text></View>
          <View style={styles.rule} />
          <Text style={styles.remainderLabel}>Unallocated amount before savings and unexpected costs</Text>
          <Text style={[styles.remainder, result.remainder < 0 && { color: colors.danger }]}>KSh {result.remainder.toLocaleString("en-KE")}</Text>
          <Text style={styles.note}>A positive remainder does not establish that borrowing is affordable. Consider irregular expenses, dependants, emergencies and income stability.</Text>
        </View>
      )}
      {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
      <Pressable accessibilityRole="button" onPress={continueToOffer} style={({ pressed }) => [styles.button, pressed && styles.pressed]}><Text style={styles.buttonText}>Continue to cost preview</Text></Pressable>
      <Text style={styles.footnote}>No data leaves this app session. Nothing is submitted to a lender and no eligibility outcome is produced.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.7, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 27, lineHeight: 33, fontWeight: "700", marginTop: 4 },
  subtitle: { color: colors.inkMuted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  principalCard: { backgroundColor: colors.forest, borderRadius: radius.md, padding: spacing.lg, gap: 6 },
  cardLabel: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  principal: { color: colors.white, fontSize: 25, fontWeight: "800" },
  card: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, padding: spacing.md, gap: 13 },
  fieldGroup: { gap: 6 },
  fieldLabel: { color: colors.ink, fontSize: 11, fontWeight: "700" },
  inputWrap: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.line, borderRadius: radius.sm, backgroundColor: colors.canvas, paddingHorizontal: 11 },
  currency: { color: colors.inkMuted, fontSize: 12, fontWeight: "700", marginRight: 8 },
  input: { flex: 1, color: colors.ink, fontSize: 14, paddingVertical: 12 },
  resultCard: { backgroundColor: colors.sage, borderRadius: radius.md, padding: spacing.md, gap: 10 },
  resultRow: { flexDirection: "row", justifyContent: "space-between" },
  resultLabel: { color: colors.forest, fontSize: 11 },
  resultValue: { color: colors.forestDeep, fontSize: 11, fontWeight: "700" },
  rule: { height: 1, backgroundColor: "#B9CCBC" },
  remainderLabel: { color: colors.forest, fontSize: 10, lineHeight: 15 },
  remainder: { color: colors.forestDeep, fontSize: 23, fontWeight: "800" },
  note: { color: colors.forest, fontSize: 10, lineHeight: 15 },
  error: { color: colors.danger, fontSize: 11 },
  button: { backgroundColor: colors.forest, borderRadius: radius.md, paddingVertical: 15, alignItems: "center" },
  pressed: { backgroundColor: colors.forestDeep, opacity: 0.9 },
  buttonText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  footnote: { color: colors.inkMuted, fontSize: 10, lineHeight: 15, textAlign: "center" },
});