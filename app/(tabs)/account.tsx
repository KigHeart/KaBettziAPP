import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { colors, radius, spacing } from "../../src/theme";

export default function AccountScreen() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function saveProfile() {
    const name = fullName.trim().replace(/\\s+/g, " ");
    const normalizedPhone = phone.replace(/[\\s-]/g, "");
    if (name.length < 2) {
      setError("Enter your name to continue.");
      return;
    }
    if (!/^(?:\\+254|0)(?:7|1)\\d{8}$/.test(normalizedPhone)) {
      setError("Enter a valid Kenyan mobile number, such as 0712 345 678.");
      return;
    }
    setFullName(name);
    setPhone(normalizedPhone);
    setSaved(true);
    setError("");
  }

  return (
    <Screen>
      <Text style={styles.kicker}>SETTINGS</Text>
      <Text style={styles.title}>Your account</Text>
      <Text style={styles.subtitle}>Set up the basics. Your details stay on this device session in this prototype.</Text>

      <View style={styles.profile}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{fullName ? fullName.charAt(0).toUpperCase() : "K"}</Text></View>
        <View style={styles.profileCopy}>
          <Text style={styles.name}>{fullName || "Welcome to KaBetzi"}</Text>
          <Text style={styles.phone}>{saved ? phone : "Profile not yet saved"}</Text>
        </View>
        <View style={styles.demoPill}><Text style={styles.demoPillText}>DEMO</Text></View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>PERSONAL DETAILS</Text>
        <Text style={styles.fieldLabel}>Full name</Text>
        <TextInput
          accessibilityLabel="Full name"
          value={fullName}
          onChangeText={(value) => { setFullName(value); setSaved(false); setError(""); }}
          placeholder="Enter your full name"
          placeholderTextColor={colors.inkMuted}
          autoCapitalize="words"
          style={styles.input}
          maxLength={80}
        />
        <Text style={styles.fieldLabel}>Mobile number</Text>
        <TextInput
          accessibilityLabel="Kenyan mobile number"
          value={phone}
          onChangeText={(value) => { setPhone(value); setSaved(false); setError(""); }}
          placeholder="0712 345 678"
          placeholderTextColor={colors.inkMuted}
          keyboardType="phone-pad"
          style={styles.input}
          maxLength={16}
        />
        {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
        {saved ? <Text style={styles.saved} accessibilityRole="status">Profile saved for this session.</Text> : null}
        <Pressable accessibilityRole="button" onPress={saveProfile} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <Text style={styles.buttonText}>Save profile</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>IDENTITY VERIFICATION</Text>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Not started</Text>
        </View>
        <Text style={styles.body}>Identity checks are not connected in this prototype. A real service would need an approved verification provider, clear consent, secure handling and a review process.</Text>
        <Text style={styles.note}>No national ID number, document image or biometric data is collected here.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>SUPPORT AND SAFETY</Text>
        <Text style={styles.rowText}>Help and support</Text>
        <View style={styles.rule} />
        <Text style={styles.rowText}>Responsible borrowing</Text>
        <View style={styles.rule} />
        <Text style={styles.rowText}>Privacy and security</Text>
      </View>
      <Text style={styles.version}>KABETZI · VERSION 0.1.0</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { color: colors.forest, fontSize: 10, letterSpacing: 1.8, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 28, fontWeight: "700", marginTop: 4 },
  subtitle: { color: colors.inkMuted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  profile: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, padding: spacing.md },
  profileCopy: { flex: 1 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.sage, alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.forest, fontSize: 18, fontWeight: "700" },
  name: { color: colors.ink, fontSize: 14, fontWeight: "700" },
  phone: { color: colors.inkMuted, fontSize: 11, marginTop: 4 },
  demoPill: { backgroundColor: colors.surfaceSoft, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 5 },
  demoPillText: { color: colors.forest, fontSize: 8, fontWeight: "800", letterSpacing: 1 },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, padding: spacing.md, gap: 10 },
  sectionLabel: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.3, fontWeight: "800", marginBottom: 2 },
  fieldLabel: { color: colors.ink, fontSize: 11, fontWeight: "700", marginTop: 2 },
  input: { backgroundColor: colors.canvas, borderColor: colors.line, borderWidth: 1, borderRadius: radius.sm, color: colors.ink, paddingHorizontal: 12, paddingVertical: 12, fontSize: 13 },
  error: { color: colors.danger, fontSize: 11, lineHeight: 16 },
  saved: { color: colors.forest, fontSize: 11, fontWeight: "600" },
  button: { backgroundColor: colors.forest, borderRadius: radius.md, paddingVertical: 14, alignItems: "center", marginTop: 2 },
  buttonPressed: { backgroundColor: colors.forestDeep, opacity: 0.9 },
  buttonText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.amber },
  statusText: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  body: { color: colors.inkMuted, fontSize: 11, lineHeight: 17 },
  note: { color: colors.forest, backgroundColor: colors.sage, borderRadius: radius.sm, padding: 10, fontSize: 10, lineHeight: 15 },
  rowText: { color: colors.ink, fontSize: 12, fontWeight: "500" },
  rule: { height: 1, backgroundColor: colors.line },
  version: { color: colors.inkMuted, fontSize: 9, letterSpacing: 1.3, textAlign: "center" },
});