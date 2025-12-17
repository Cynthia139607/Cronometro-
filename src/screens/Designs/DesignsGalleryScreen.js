import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTimers } from "../../store/timersStore";
import { DESIGNS, DESIGN_THEME } from "../../ui/designs/designs";
import { TimerRenderer } from "../../ui/designs/TimerRenderer";
import { useTheme } from "../../store/themeStore";

export function DesignsGalleryScreen() {
  const { theme } = useTheme();
  const { state, dispatch, getElapsedMs, formatMs } = useTimers();
  const t = state.timer;

  const elapsed = getElapsedMs(t);
  const formatted = formatMs(elapsed);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Diseños</Text>
          <Text style={[styles.subtitle, { color: theme.sub }]}>
            Selecciona el estilo visual del cronómetro
          </Text>

          <View style={[styles.activePill, { borderColor: theme.border, backgroundColor: theme.card }]}>
            <View style={styles.activeDot} />
            <Text style={[styles.activeText, { color: theme.text }]}>Actual: {nameOf(t.designId)}</Text>
          </View>
        </View>

        <View style={styles.grid}>
          {DESIGNS.map((d) => {
            const isActive = t.designId === d.id;
            const themeDesign = DESIGN_THEME[d.id] ?? DESIGN_THEME.classic;

            return (
              <TouchableOpacity
                key={d.id}
                activeOpacity={0.9}
                onPress={() => dispatch({ type: "SET_GLOBAL_DESIGN", designId: d.id })}
                style={[
                  styles.card,
                  { backgroundColor: theme.card, borderColor: isActive ? themeDesign.accent : theme.border },
                ]}
              >
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardTitle, { color: theme.text }]} numberOfLines={1}>
                    {d.name}
                  </Text>

                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: isActive ? themeDesign.accent : theme.border },
                    ]}
                  />
                </View>

                <View style={[styles.previewBox, { borderColor: theme.border, backgroundColor: theme.surface }]}>
                  <View style={styles.previewInner}>
                    <TimerRenderer designId={d.id} label="" formatted={formatted} elapsedMs={elapsed} compact />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[styles.footerNote, { color: theme.sub }]}>
          Cambiar el diseño no inicia el cronómetro. El control se mantiene en la pantalla principal.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function nameOf(id) {
  return DESIGNS.find((x) => x.id === id)?.name ?? id;
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  // ✅ paddingTop aquí baja el título sin romper el scroll
  content: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 28 },

  header: { marginBottom: 18 },
  title: { fontSize: 28, fontWeight: "900" },
  subtitle: { marginTop: 6, fontSize: 13 },

  activePill: {
    marginTop: 12,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  activeDot: { width: 8, height: 8, borderRadius: 999, backgroundColor: "#22c55e" },
  activeText: { fontSize: 12, fontWeight: "800" },

  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },

  card: {
    width: "48%",
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
    marginBottom: 16,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 10,
  },
  cardTitle: { fontSize: 13, fontWeight: "900", flex: 1 },

  statusDot: { width: 10, height: 10, borderRadius: 999 },

  previewBox: {
    height: 150,
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  previewInner: { transform: [{ scale: 0.95 }], width: "100%" },

  footerNote: { marginTop: 6, fontSize: 12, lineHeight: 17 },
});
