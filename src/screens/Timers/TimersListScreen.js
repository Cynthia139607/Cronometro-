import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTimers } from "../../store/timersStore";
import { TimerRenderer } from "../../ui/designs/TimerRenderer";
import { useTheme } from "../../store/themeStore";

export function TimersListScreen() {
  const { theme } = useTheme();
  const { state, dispatch, getElapsedMs, formatMs } = useTimers();
  const t = state.timer;

  // refresco para que avance en vivo
  const [, force] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => force((x) => x + 1), 80);
    return () => clearInterval(id);
  }, []);

  const elapsed = getElapsedMs(t);
  const formatted = formatMs(elapsed);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>Cronometro</Text>

        <TimerRenderer designId={t.designId} label={t.name} formatted={formatted} elapsedMs={elapsed} />

        <View style={styles.controls}>
          <Btn
            theme={theme}
            label={t.isRunning ? "Pausar" : "Iniciar"}
            onPress={() => dispatch({ type: t.isRunning ? "PAUSE" : "START" })}
          />
          <Btn theme={theme} label="Reiniciar" onPress={() => dispatch({ type: "RESET" })} />
        </View>

        <View style={styles.controls2}>
          <Btn
            theme={theme}
            label="Parcial"
            onPress={() => dispatch({ type: "ADD_LAP" })}
            disabled={!t.isRunning}
            subtle
          />
          <Btn
            theme={theme}
            label="Limpiar"
            onPress={() => dispatch({ type: "CLEAR_LAPS" })}
            disabled={t.laps.length === 0}
            subtle
          />
        </View>

        <View style={styles.lapsHeader}>
          <Text style={[styles.lapsTitle, { color: theme.text }]}>Parciales</Text>
          <Text style={[styles.lapsCount, { color: theme.sub }]}>{t.laps.length}</Text>
        </View>

        <FlatList
          data={t.laps}
          keyExtractor={(x) => x.id}
          contentContainerStyle={{ paddingBottom: 14 }}
          ListEmptyComponent={
            <Text style={[styles.empty, { color: theme.sub }]}>
              Inicia el cronómetro y presiona “Parcial”.
            </Text>
          }
          renderItem={({ item, index }) => {
            const prev = t.laps[index + 1];
            const delta = prev ? item.elapsedMs - prev.elapsedMs : item.elapsedMs;

            return (
              <View style={[styles.lapRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Text style={[styles.lapIndex, { color: theme.sub }]}>#{t.laps.length - index}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.lapMain, { color: theme.text }]}>Total: {formatMs(item.elapsedMs)}</Text>
                  <Text style={[styles.lapSub, { color: theme.sub }]}>Vuelta: +{formatMs(delta)}</Text>
                </View>
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}

function Btn({ label, onPress, disabled, subtle, theme }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.btn,
        { backgroundColor: subtle ? theme.surface : theme.primary, borderColor: theme.border },
        subtle && styles.btnSubtle,
        disabled && styles.btnDisabled,
      ]}
    >
      <Text style={[styles.btnText, { color: subtle ? theme.text : theme.primaryText }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8, // ✅ baja el título
  },

  title: { fontSize: 24, fontWeight: "900", marginBottom: 12 },

  controls: { flexDirection: "row", gap: 12, marginTop: 10 },
  controls2: { flexDirection: "row", gap: 12, marginTop: 10 },

  btn: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: "center" },
  btnSubtle: { borderWidth: 1 },
  btnText: { fontWeight: "900" },
  btnDisabled: { opacity: 0.45 },

  lapsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 10,
  },
  lapsTitle: { fontSize: 16, fontWeight: "900" },
  lapsCount: { fontWeight: "900" },

  empty: { marginTop: 10 },

  lapRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },
  lapIndex: { fontWeight: "900", width: 44, textAlign: "center" },
  lapMain: { fontWeight: "900" },
  lapSub: { marginTop: 2, fontWeight: "800" },
});
