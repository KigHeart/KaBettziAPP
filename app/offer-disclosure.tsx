import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Screen } from "../src/components/Screen";
import { colors, radius, spacing } from "../src/theme";

function money(value: number) {
  return value.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function OfferDisclosureScreen() {
  const params = useLocalSearchParams<{ principal?: string; fee?: string; dueDate?: string; remainder?: string }>();
  const principal = Number(params.principal);
  const fee = Number(params.fee);
  const total = principal + fee;
  const valid = Number.isFinite(principal) && principal > 0 && Number.isFinite(fee) && fee >= 0 && /^\\d{4}-\\d{2}-\\d{2}$/.test(params.dueDate ?? "");

  return (
    <Screen>
      <Text style={styles.kicker}>DISCLOSURE PREVIEW</Text>
      <Text style={styles.title}>The important numbers, together.</Text>
      <Text style={styles.subtitle}>A real offer must present these details clearly before a borrower accepts.</Text>
      <View style={styles.card}>
        <View style={styles.top}><Text style={styles.topLabel}>ILLUSTRATIVE REPAYMENT</Text><Text style={styles.topAmount}>KSh {valid ? money(total) : "—"}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Cash amount / principal</Text><Text style={styles.value}>KSh {valid ? money(principal) : "—"}</Text></View>
        <View style={styles.row}><Text style={styles.label}>All fees entered</Text><Text style={styles.value}>KSh {valid ? money(fee) : "—"}</Text></View>
        <View style={styles.rule} />
        <View style={styles.row}><Text style={styles.label}>Total repayment</Text><Text style={styles.valueStrong}>KSh {valid ? money(total) : "—"}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Due date</Text><Text style={styles.value}>{params.dueDate || "Not set"}</Text></View>
      </View>
      <View style={styles.checklist}>
        <Text style={styles.sectionLabel}>BEFORE ACCEPTANCE, A REAL OFFER MUST ALSO STATE</Text>
        <Text style={styles.item}>• Interest rate and how it is calculated, if applicable.</Text>
        <Text style={styles.item}>• Every mandatory and optional charge, including taxes.</Text>
        <Text style={styles.item}>• Payment schedule, method, late fees and default consequences.</Text>
        <Text style={styles.item}>• Early repayment rules, complaint channels and cancellation rights.</Text>
        <Text style={styles.item}>• Lender identity, licence status and applicable agreement terms.</Text>
      </View>
      <View style={styles.warning}><Text style={styles.warningTitle}>This is not a loan offer</Text><Text style={styles.warningText}>No lender has assessed you. No credit decision, approval, disbursement or repayment obligation is created. The fee and date are examples entered on the previous screen.</Text></View>
      <Pressable accessibilityRole="button" onPress={() => router.replace("/(tabs)/borrow")} style={({ pressed }) => [styles.button, pressed && styles.pressed]}><Text style={styles.buttonText}>Return to Borrow</Text></Pressable>
      <Text style={styles.footnote}>Prototype disclosure layout · No financial transaction has taken place.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.7, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 27, lineHeight: 33, fontWeight: "700", marginTop: 4 },
  subtitle: { color: colors.inkMuted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  card: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, padding: spacing.md, gap: 13 },
  top: { backgroundColor: colors.forest, borderRadius: radius.sm, padding: spacing.md, gap: 6 },
  topLabel: { color: "#D4E1D5", fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  topAmount: { color: colors.white, fontSize: 27, fontWeight: "800" },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  label: { color: colors.inkMuted, fontSize: 11, flex: 1 },
  value: { color: colors.ink, fontSize: 11, fontWeight: "700" },
  valueStrong: { color: colors.forest, fontSize: 12, fontWeight: "800" },
  rule: { height: 1, backgroundColor: colors.line },
  checklist: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, padding: spacing.md, gap: 10 },
  sectionLabel: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.1, fontWeight: "800" },
  item: { color: colors.ink, fontSize: 11, lineHeight: 16 },
  warning: { backgroundColor: colors.amberSoft, borderRadius: radius.md, padding: spacing.md, gap: 6 },
  warningTitle: { color: "#654B26", fontSize: 12, fontWeight: "800" },
  warningText: { color: "#775F3D", fontSize: 10, lineHeight: 15 },
  button: { backgroundColor: colors.forest, borderRadius: radius.md, paddingVertical: 15, alignItems: "center" },
  pressed: { backgroundColor: colors.forestDeep, opacity: 0.9 },
  buttonText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  footnote: { color: colors.inkMuted, fontSize: 10, textAlign: "center" },
});