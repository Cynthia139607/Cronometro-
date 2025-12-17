import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../store/themeStore";

export function SettingsScreen() {
  const { theme, mode, toggle } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>Ajustes</Text>
        <Text style={[styles.sub, { color: theme.sub }]}>
          Personaliza el modo de la aplicación y revisa la información.
        </Text>

        {/* Tema */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Tema</Text>
          <Text style={[styles.cardDesc, { color: theme.sub }]}>
            Cambia entre modo claro y modo noche.
          </Text>

          <TouchableOpacity
            onPress={toggle}
            activeOpacity={0.9}
            style={[styles.toggleBtn, { backgroundColor: theme.primary }]}
          >
            <Text style={[styles.toggleText, { color: theme.primaryText }]}>
              {mode === "dark" ? "Activar modo claro" : "Activar modo noche"}
            </Text>
          </TouchableOpacity>

          <View style={[styles.pill, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.pillText, { color: theme.sub }]}>
              Modo actual:{" "}
              <Text style={{ color: theme.text, fontWeight: "900" }}>
                {mode === "dark" ? "Noche" : "Claro"}
              </Text>
            </Text>
          </View>
        </View>

        {/* Información */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Información</Text>

          <InfoRow label="Aplicación" value="Cronometro" theme={theme} />
          <InfoRow label="Versión" value="1.0.0" theme={theme} />
          <InfoRow label="Autor" value="Cynthia" theme={theme} />
          <InfoRow label="Plataforma" value="Expo / React Native" theme={theme} />

          <Text style={[styles.small, { color: theme.sub }]}>
            (Recuerda siempre dar lo mejor de ti)
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

function InfoRow({ label, value, theme }) {
  return (
    <View style={[styles.row, { borderColor: theme.border }]}>
      <Text style={[styles.rowLabel, { color: theme.sub }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8, // ✅ baja el título
  },

  title: { fontSize: 24, fontWeight: "900" },
  sub: { marginTop: 6, marginBottom: 16, fontSize: 13, lineHeight: 18 },

  card: { borderWidth: 1, borderRadius: 18, padding: 14, marginBottom: 14 },
  cardTitle: { fontSize: 16, fontWeight: "900" },
  cardDesc: { marginTop: 6, fontSize: 13, lineHeight: 18 },

  toggleBtn: { marginTop: 12, paddingVertical: 12, borderRadius: 12, alignItems: "center" },
  toggleText: { fontWeight: "900" },

  pill: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: "flex-start",
  },
  pillText: { fontWeight: "800", fontSize: 12 },

  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, marginTop: 6 },
  rowLabel: { fontWeight: "800" },
  rowValue: { fontWeight: "900" },

  small: { marginTop: 10, fontSize: 12, lineHeight: 16 },
});
