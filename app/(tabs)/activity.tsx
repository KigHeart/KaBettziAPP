import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { useDemo } from "../../src/state/demo";
import { colors, radius, spacing } from "../../src/theme";

export default function ActivityScreen() {
  const { requests } = useDemo();

  return (
    <Screen>
      <Text style={styles.kicker}>YOUR ACCOUNT</Text>
      <Text style={styles.title}>Activity</Text>
      <Text style={styles.subtitle}>A clear record of activity in this demo session.</Text>

      {requests.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.emptyIcon}>≡</Text>
          <Text style={styles.cardTitle}>No activity yet</Text>
          <Text style={styles.body}>Create a simulated request in Borrow and it will appear here.</Text>
        </View>
      ) : (
        <View style={styles.list}>
          <Text style={styles.sectionLabel}>RECENT REQUESTS</Text>
          {requests.map((request) => (
            <View key={request.id} style={styles.row}>
              <View style={styles.requestMark}><Text style={styles.requestSymbol}>↗</Text></View>
              <View style={styles.requestInfo}>
                <Text style={styles.requestTitle}>Loan request · demo</Text>
                <Text style={styles.date}>{new Date(request.createdAt).toLocaleString()}</Text>
                <Text style={styles.status}>{request.status}</Text>
              </View>
              <Text style={styles.amount}>KSh {request.amount.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.footnote}>Demo records are held in memory only. They are not financial transactions and will disappear when the app restarts.</Text>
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
  list: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.md, marginTop: 16 },
  sectionLabel: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.3, fontWeight: "800", marginBottom: 5 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.line, gap: 10 },
  requestMark: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surfaceSoft, alignItems: "center", justifyContent: "center" },
  requestSymbol: { color: colors.forest, fontSize: 18 },
  requestInfo: { flex: 1, gap: 3 },
  requestTitle: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  date: { color: colors.inkMuted, fontSize: 10 },
  status: { color: colors.forest, fontSize: 10, fontWeight: "700" },
  amount: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  footnote: { color: colors.inkMuted, fontSize: 10, marginTop: 10, lineHeight: 15 },
});
