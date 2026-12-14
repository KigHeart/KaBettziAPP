import { StyleSheet, Text, View, Pressable } from "react-native";
import { Screen, SectionHeading } from "../../src/components/Screen";
import { colors, radius, spacing } from "../../src/theme";

function Action({ label, symbol, onPress }: { label: string; symbol: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.action, pressed && { opacity: 0.75 }]}>
      <View style={styles.actionIcon}><Text style={styles.actionSymbol}>{symbol}</Text></View>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.topbar}>
        <View>
          <Text style={styles.eyebrow}>KABETZI</Text>
          <Text style={styles.greeting}>Good afternoon</Text>
        </View>
        <Pressable style={styles.avatar}><Text style={styles.avatarText}>K</Text></Pressable>
      </View>

      <View style={styles.balanceCard}>
        <View style={styles.balanceTop}>
          <Text style={styles.balanceLabel}>AVAILABLE TO BORROW</Text>
          <View style={styles.demoPill}><Text style={styles.demoText}>DEMO</Text></View>
        </View>
        <Text style={styles.balanceAmount}>KSh 0.00</Text>
        <Text style={styles.balanceNote}>Your borrowing limit will appear here once assessed.</Text>
        <View style={styles.balanceDivider} />
        <View style={styles.balanceFooter}>
          <View><Text style={styles.metaLabel}>CURRENT LOAN</Text><Text style={styles.metaValue}>No active loan</Text></View>
          <View><Text style={styles.metaLabel}>NEXT PAYMENT</Text><Text style={styles.metaValue}>—</Text></View>
        </View>
      </View>

      <View style={styles.actions}>
        <Action label="Request loan" symbol="＋" />
        <Action label="Repay" symbol="↗" />
        <Action label="Lend" symbol="⇧" />
        <Action label="History" symbol="≡" />
      </View>

      <SectionHeading title="Your activity" action={<Text style={styles.link}>See all</Text>} />
      <View style={styles.emptyCard}>
        <View style={styles.emptyMark}><Text style={styles.emptySymbol}>↗</Text></View>
        <Text style={styles.emptyTitle}>Nothing to show yet</Text>
        <Text style={styles.emptyBody}>Your loan requests, repayments and lending activity will appear here.</Text>
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Borrow with clarity</Text>
        <Text style={styles.noticeBody}>Review the full cost, repayment date and terms before accepting any offer.</Text>
      </View>
      <Text style={styles.disclaimer}>Demo experience · No real money is moved</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topbar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: spacing.sm },
  eyebrow: { color: colors.forest, fontSize: 11, letterSpacing: 2.2, fontWeight: "800" },
  greeting: { color: colors.ink, fontSize: 25, fontWeight: "700", marginTop: 5, letterSpacing: -0.6 },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.sage, alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.forest, fontWeight: "700", fontSize: 16 },
  balanceCard: { backgroundColor: colors.forest, borderRadius: radius.lg, padding: spacing.lg, gap: 9 },
  balanceTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  balanceLabel: { color: "#D4E1D5", fontSize: 10, letterSpacing: 1.3, fontWeight: "700" },
  demoPill: { backgroundColor: "#42634F", paddingHorizontal: 9, paddingVertical: 4, borderRadius: radius.pill },
  demoText: { color: "#EAF0E8", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  balanceAmount: { color: colors.white, fontSize: 35, fontWeight: "700", letterSpacing: -1.1, marginTop: 4 },
  balanceNote: { color: "#D4E1D5", fontSize: 12, lineHeight: 18, maxWidth: 270 },
  balanceDivider: { height: 1, backgroundColor: "#52705B", marginTop: 12, marginBottom: 5 },
  balanceFooter: { flexDirection: "row", gap: 42 },
  metaLabel: { color: "#B9CCBC", fontSize: 9, letterSpacing: 1, fontWeight: "700" },
  metaValue: { color: colors.white, fontSize: 13, fontWeight: "600", marginTop: 5 },
  actions: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  action: { alignItems: "center", flex: 1, gap: 8 },
  actionIcon: { width: 54, height: 54, borderRadius: 18, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, alignItems: "center", justifyContent: "center" },
  actionSymbol: { fontSize: 24, color: colors.forest, fontWeight: "500" },
  actionLabel: { fontSize: 10, color: colors.ink, fontWeight: "600" },
  link: { color: colors.forest, fontSize: 12, fontWeight: "700" },
  emptyCard: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, padding: spacing.lg, alignItems: "center" },
  emptyMark: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.surfaceSoft, alignItems: "center", justifyContent: "center", marginBottom: 11 },
  emptySymbol: { color: colors.forest, fontSize: 20 },
  emptyTitle: { color: colors.ink, fontWeight: "700", fontSize: 14 },
  emptyBody: { color: colors.inkMuted, fontSize: 12, textAlign: "center", lineHeight: 18, marginTop: 5, maxWidth: 260 },
  notice: { backgroundColor: colors.amberSoft, padding: spacing.md, borderRadius: radius.md, gap: 4 },
  noticeTitle: { color: "#654B26", fontWeight: "700", fontSize: 13 },
  noticeBody: { color: "#775F3D", fontSize: 12, lineHeight: 18 },
  disclaimer: { color: colors.inkMuted, fontSize: 10, textAlign: "center", marginTop: -6 },
});