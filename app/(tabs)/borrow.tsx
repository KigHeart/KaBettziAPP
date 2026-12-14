import { useState } from "react";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { useDemo } from "../../src/state/demo";
import { colors, radius, spacing } from "../../src/theme";

export default function BorrowScreen() {
  const [amountText, setAmountText] = useState("");
  const [error, setError] = useState("");
  const [submittedAmount, setSubmittedAmount] = useState<number | null>(null);
  const { addRequest } = useDemo();

  function readAmount() {
    const normalized = amountText.replace(/,/g, "").trim();
    const amount = Number(normalized);
    if (!normalized || !Number.isFinite(amount) || amount <= 0 || !/^\\d+(\\.\\d{1,2})?$/.test(normalized)) {
      setError("Enter a valid amount greater than zero, using up to two decimal places.");
      return null;
    }
    return amount;
  }

  function previewAffordability() {
    const amount = readAmount();
    if (amount !== null) router.push({ pathname: "/assessment", params: { amount: String(amount) } });
  }

  function submitRequest() {
    const normalized = amountText.replace(/,/g, "").trim();
    const amount = Number(normalized);

    if (!normalized || !Number.isFinite(amount) || amount <= 0 || !/^\d+(\.\d{1,2})?$/.test(normalized)) {
      setError("Enter a valid amount greater than zero, using up to two decimal places.");
      return;
    }

    addRequest(amount);
    setSubmittedAmount(amount);
    setAmountText("");
    setError("");
  }

  return (
    <Screen>
      <Text style={styles.kicker}>BORROWING · DEMO</Text>
      <Text style={styles.title}>Start with a clear request.</Text>
      <Text style={styles.subtitle}>This preview lets you try the request flow without applying for a real loan.</Text>

      {submittedAmount !== null && (
        <View style={styles.successCard} accessibilityRole="summary">
          <Text style={styles.successEyebrow}>DEMO REQUEST CREATED</Text>
          <Text style={styles.successAmount}>KSh {submittedAmount.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
          <Text style={styles.successBody}>Your simulated request has been added to Activity for this app session.</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.label}>HOW MUCH WOULD YOU LIKE TO REQUEST?</Text>
        <View style={styles.amountField}>
          <Text style={styles.currency}>KSh</Text>
          <TextInput
            accessibilityLabel="Requested amount in Kenyan shillings"
            value={amountText}
            onChangeText={(value) => { setAmountText(value); setError(""); }}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={colors.inkMuted}
            style={styles.input}
            maxLength={14}
          />
        </View>
        {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
        <Pressable
          accessibilityRole="button"
          onPress={submitRequest}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Create demo request</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={previewAffordability} style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}>
          <Text style={styles.secondaryButtonText}>Preview affordability and costs</Text>
        </Pressable>
        <Text style={styles.helper}>No fees, interest rate, eligibility or repayment terms are simulated here.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>BEFORE A REAL BORROWING FLOW</Text>
        <Text style={styles.point}>01  Verify identity and assess affordability.</Text>
        <Text style={styles.point}>02  Show every fee and the total repayment amount.</Text>
        <Text style={styles.point}>03  Make the repayment date and terms clear.</Text>
        <Text style={styles.point}>04  Never borrow to fund gambling.</Text>
      </View>
      <Text style={styles.footnote}>Prototype only. Requests are stored in memory for this session and disappear when the app restarts. No loan applications or disbursements are processed.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.8, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 28, fontWeight: "700", lineHeight: 34, marginTop: 5, maxWidth: 310 },
  subtitle: { color: colors.inkMuted, fontSize: 13, lineHeight: 20, marginTop: 7 },
  card: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, padding: spacing.lg, marginTop: 2, gap: 12 },
  label: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  amountField: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.line, borderRadius: radius.sm, paddingHorizontal: spacing.md, minHeight: 58, backgroundColor: colors.canvas },
  currency: { color: colors.inkMuted, fontSize: 16, fontWeight: "700", marginRight: 10 },
  input: { flex: 1, color: colors.ink, fontSize: 22, fontWeight: "700", paddingVertical: 12 },
  error: { color: colors.danger, fontSize: 12, lineHeight: 17 },
  button: { backgroundColor: colors.forest, borderRadius: radius.md, paddingVertical: 15, alignItems: "center" },
  secondaryButton: { borderWidth: 1, borderColor: colors.forest, borderRadius: radius.md, paddingVertical: 14, alignItems: "center" },
  secondaryButtonText: { color: colors.forest, fontSize: 12, fontWeight: "700" },
  buttonPressed: { backgroundColor: colors.forestDeep, opacity: 0.9 },
  buttonText: { color: colors.white, fontSize: 13, fontWeight: "700" },
  helper: { color: colors.inkMuted, fontSize: 10, lineHeight: 15 },
  successCard: { backgroundColor: colors.sage, borderRadius: radius.md, padding: spacing.lg, gap: 7 },
  successEyebrow: { color: colors.forest, fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  successAmount: { color: colors.forestDeep, fontSize: 24, fontWeight: "800" },
  successBody: { color: colors.forest, fontSize: 12, lineHeight: 18 },
  point: { color: colors.ink, fontSize: 12, lineHeight: 19 },
  footnote: { color: colors.inkMuted, fontSize: 10, lineHeight: 15, textAlign: "center" },
});
