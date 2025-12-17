import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import Svg, { Circle, Line } from "react-native-svg";
import { DESIGN_THEME } from "./designs";

function pad2(n) {
  return String(n).padStart(2, "0");
}

function msParts(ms) {
  const total = Math.max(0, ms);
  const h = Math.floor(total / 3600000);
  const m = Math.floor((total % 3600000) / 60000);
  const s = Math.floor((total % 60000) / 1000);
  const cs = Math.floor((total % 1000) / 10);
  return { h, m, s, cs };
}

function shadow(shadowColor = "#000") {
  return Platform.select({
    ios: {
      shadowColor,
      shadowOpacity: 0.25,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 10 },
    },
    android: { elevation: 8 },
    default: {},
  });
}

/**
 * Props:
 * - designId
 * - label
 * - formatted
 * - elapsedMs
 * - compact: boolean (true para previews en Diseños)
 */
export function TimerRenderer({ designId, label, formatted, elapsedMs, compact = false }) {
  const theme = DESIGN_THEME[designId] ?? DESIGN_THEME.classic;

  // tamaños para preview vs pantalla principal
  const timeBig = compact ? 28 : 38;
  const timeMed = compact ? 16 : 20;

  // 1) MINIMAL
  if (designId === "minimal") {
    const { h, m, s, cs } = msParts(elapsedMs);
    return (
      <View style={[styles.cardBase, styles.cardMinimal, compact && styles.compactCard, shadow("#111827")]}>
        {!!label && !compact && <Text style={styles.minLabel}>{label}</Text>}

        <View style={styles.minRow}>
          <Text style={[styles.minBig, { fontSize: compact ? 34 : 42 }]}>{pad2(h)}</Text>
          <Text style={[styles.minSep, { fontSize: compact ? 22 : 30 }]}>::</Text>
          <Text style={[styles.minBig, { fontSize: compact ? 34 : 42 }]}>{pad2(m)}</Text>
          <Text style={[styles.minSep, { fontSize: compact ? 22 : 30 }]}>::</Text>
          <Text style={[styles.minBig, { fontSize: compact ? 34 : 42 }]}>{pad2(s)}</Text>
        </View>

        {!compact && (
          <View style={styles.minFooter}>
            <View style={styles.pillDark}>
              <Text style={styles.pillText}>CS {pad2(cs)}</Text>
            </View>
            <Text style={styles.minHint}>Diseño limpio · lectura rápida</Text>
          </View>
        )}
      </View>
    );
  }

  // 2) NEON
  if (designId === "neon") {
    const { h, m, s, cs } = msParts(elapsedMs);
    return (
      <View style={[styles.cardBase, styles.cardNeonWrap, compact && styles.compactCard]}>
        {!compact && <View style={styles.neonGlow} />}
        <View style={[styles.cardNeon, shadow("#0ea5e9")]}>
          {!compact && (
            <View style={styles.neonTopRow}>
              {!!label && <Text style={styles.neonLabel}>{label}</Text>}
              <View style={styles.neonChip}>
                <Text style={styles.neonChipText}>NEON</Text>
              </View>
            </View>
          )}

          <View style={styles.neonGrid}>
            <NeonBox title="HH" value={pad2(h)} compact={compact} />
            <NeonBox title="MM" value={pad2(m)} compact={compact} />
            <NeonBox title="SS" value={pad2(s)} compact={compact} />
            <NeonBox title="CS" value={pad2(cs)} compact={compact} />
          </View>
        </View>
      </View>
    );
  }

  // 3) SPLIT
  if (designId === "split") {
    const { h, m, s, cs } = msParts(elapsedMs);
    return (
      <View style={[styles.cardBase, styles.cardSplit, compact && styles.compactCard, shadow("#000")]}>
        {!compact && (
          <View style={styles.splitHeader}>
            <View style={styles.splitDot} />
            {!!label && <Text style={styles.splitLabel}>{label}</Text>}
          </View>
        )}

        <View style={styles.splitRow}>
          <SplitBox title="HORAS" value={pad2(h)} accent={theme.accent} compact={compact} />
          <SplitBox title="MIN" value={pad2(m)} accent={theme.accent} compact={compact} />
        </View>
        <View style={styles.splitRow}>
          <SplitBox title="SEG" value={pad2(s)} accent={theme.accent} compact={compact} />
          <SplitBox title="CENT" value={pad2(cs)} accent={theme.accent} compact={compact} />
        </View>

        {!compact && <Text style={styles.splitFooter}>Panel modular · estilo dashboard</Text>}
      </View>
    );
  }

  // 4) RING
  if (designId === "ring") {
    const radius = compact ? 44 : 56;
    const stroke = compact ? 10 : 12;
    const c = 2 * Math.PI * radius;

    const seconds = (elapsedMs / 1000) % 60;
    const progress = seconds / 60;
    const dash = c * (1 - progress);

    const size = compact ? 130 : 160;
    const center = size / 2;

    return (
      <View style={[styles.cardBase, styles.cardRing, compact && styles.compactCard, shadow("#000")]}>
        {!!label && !compact && <Text style={styles.ringLabel}>{label}</Text>}

        <View style={styles.ringWrap}>
          <Svg width={size} height={size}>
            <Circle cx={center} cy={center} r={radius} stroke="#1f2a44" strokeWidth={stroke} fill="none" />
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke={theme.accent}
              strokeWidth={stroke}
              fill="none"
              strokeDasharray={`${c} ${c}`}
              strokeDashoffset={dash}
              strokeLinecap="round"
              rotation="-90"
              origin={`${center},${center}`}
            />
          </Svg>

          <View style={styles.ringCenter}>
            <Text style={[styles.ringTime, { fontSize: timeMed }]}>{formatted}</Text>
            {!compact && <Text style={styles.ringSub}>Progreso por segundo</Text>}
          </View>
        </View>
      </View>
    );
  }

  // 5) ANALOG
  if (designId === "analog") {
    const { m, s } = msParts(elapsedMs);
    const cx = 70,
      cy = 70,
      r = compact ? 48 : 58;

    const secAngle = (s / 60) * 2 * Math.PI;
    const minAngle = (m / 60) * 2 * Math.PI;

    const sx = cx + r * Math.sin(secAngle);
    const sy = cy - r * Math.cos(secAngle);

    const mx = cx + (r - 14) * Math.sin(minAngle);
    const my = cy - (r - 14) * Math.cos(minAngle);

    return (
      <View style={[styles.cardBase, styles.cardAnalog, compact && styles.compactCard, shadow("#000")]}>
        {!compact && (
          <View style={styles.analogHeader}>
            {!!label && <Text style={styles.analogLabel}>{label}</Text>}
            <Text style={styles.analogBadge}>DIAL</Text>
          </View>
        )}

        <View style={[styles.analogBody, compact && { gap: 10 }]}>
          <Svg width={compact ? 140 : 160} height={compact ? 140 : 160}>
            <Circle cx={cx} cy={cy} r={r} stroke="#2a2a2a" strokeWidth={compact ? 7 : 8} fill="none" />
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * 2 * Math.PI;
              const x1 = cx + (r - 5) * Math.sin(a);
              const y1 = cy - (r - 5) * Math.cos(a);
              const x2 = cx + (r - 15) * Math.sin(a);
              const y2 = cy - (r - 15) * Math.cos(a);
              return <Line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3a3a3a" strokeWidth="3" />;
            })}
            <Line x1={cx} y1={cy} x2={mx} y2={my} stroke="#a78bfa" strokeWidth={compact ? 5 : 6} strokeLinecap="round" />
            <Line x1={cx} y1={cy} x2={sx} y2={sy} stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
            <Circle cx={cx} cy={cy} r="5" fill="#a78bfa" />
          </Svg>

          <View style={styles.analogTextWrap}>
            <Text style={[styles.analogTime, { fontSize: compact ? 16 : 20 }]}>{formatted}</Text>
            {!compact && <Text style={styles.analogSub}>Estilo analógico · lectura digital</Text>}
          </View>
        </View>
      </View>
    );
  }

  // 6) CLASSIC (default)
  return (
    <View style={[styles.cardBase, styles.cardClassic, compact && styles.compactCard, shadow("#000")]}>
      {!compact && (
        <View style={styles.classicHeader}>
          <View style={[styles.classicAccentBar, { backgroundColor: theme.accent }]} />
          <View style={{ flex: 1 }}>
            {!!label && <Text style={styles.classicLabel}>{label}</Text>}
            <Text style={styles.classicSub}>Classic · Pro card</Text>
          </View>
          <View style={styles.classicChip}>
            <Text style={styles.classicChipText}>PRO</Text>
          </View>
        </View>
      )}

      <Text style={[styles.classicTime, { fontSize: compact ? timeBig : 38 }]}>{formatted}</Text>

      {!compact && (
        <View style={styles.classicFooterRow}>
          <InfoPill text="Iniciar / Pausar / Reiniciar" />
          <InfoPill text="6 estilos" />
        </View>
      )}
    </View>
  );
}

function NeonBox({ title, value, compact }) {
  return (
    <View style={[styles.neonBox, compact && { width: "48%", padding: 10 }]}>
      <Text style={[styles.neonBoxTitle, compact && { fontSize: 11 }]}>{title}</Text>
      <Text style={[styles.neonBoxValue, compact && { fontSize: 22 }]}>{value}</Text>
    </View>
  );
}

function SplitBox({ title, value, accent, compact }) {
  return (
    <View style={[styles.splitBox, compact && { padding: 10, borderRadius: 16 }]}>
      <View style={[styles.splitBoxAccent, { backgroundColor: accent }]} />
      <Text style={[styles.splitBoxTitle, compact && { fontSize: 11 }]}>{title}</Text>
      <Text style={[styles.splitBoxValue, compact && { fontSize: 26, marginTop: 4 }]}>{value}</Text>
    </View>
  );
}

function InfoPill({ text }) {
  return (
    <View style={styles.infoPill}>
      <Text style={styles.infoPillText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cardBase: { borderRadius: 20, padding: 16, marginBottom: 12 },
  compactCard: { padding: 12 },

  // Classic
  cardClassic: { backgroundColor: "#0f172a", borderWidth: 1, borderColor: "#1f2a44" },
  classicHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 10 },
  classicAccentBar: { width: 8, height: 34, borderRadius: 8 },
  classicLabel: { color: "#fff", fontSize: 14, fontWeight: "800" },
  classicSub: { color: "#94a3b8", fontSize: 12, marginTop: 2 },
  classicChip: { borderWidth: 1, borderColor: "#1f2a44", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 },
  classicChipText: { color: "#e2e8f0", fontWeight: "900", fontSize: 12 },
  classicTime: { color: "#fff", fontWeight: "900", letterSpacing: 0.5 },
  classicFooterRow: { flexDirection: "row", gap: 8, marginTop: 12, flexWrap: "wrap" },
  infoPill: { backgroundColor: "#111c33", borderWidth: 1, borderColor: "#1f2a44", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 999 },
  infoPillText: { color: "#cbd5e1", fontSize: 12, fontWeight: "700" },

  // Minimal
  cardMinimal: { backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#e5e7eb" },
  minLabel: { color: "#111827", fontSize: 13, fontWeight: "900", letterSpacing: 0.4 },
  minRow: { flexDirection: "row", alignItems: "flex-end", marginTop: 6 },
  minBig: { color: "#111827", fontWeight: "900", letterSpacing: 1 },
  minSep: { color: "#6b7280", fontWeight: "900", marginHorizontal: 6, marginBottom: 6 },
  minFooter: { marginTop: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  pillDark: { backgroundColor: "#111827", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  pillText: { color: "#fff", fontWeight: "900", fontSize: 12 },
  minHint: { color: "#6b7280", fontSize: 12, fontWeight: "700" },

  // Neon
  cardNeonWrap: { position: "relative" },
  neonGlow: { position: "absolute", left: 12, right: 12, top: 10, bottom: 10, borderRadius: 22, backgroundColor: "#0ea5e9", opacity: 0.12 },
  cardNeon: { backgroundColor: "#05070c", borderWidth: 1, borderColor: "#0ea5e9", borderRadius: 20, padding: 14 },
  neonTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  neonLabel: { color: "#b9f6ff", fontSize: 14, fontWeight: "900", letterSpacing: 0.6 },
  neonChip: { borderWidth: 1, borderColor: "#22d3ee", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  neonChipText: { color: "#22d3ee", fontWeight: "900", fontSize: 12 },
  neonGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  neonBox: { width: "47%", backgroundColor: "#07101f", borderWidth: 1, borderColor: "#12314d", borderRadius: 16, padding: 12 },
  neonBoxTitle: { color: "#7dd3fc", fontWeight: "900", letterSpacing: 1 },
  neonBoxValue: { color: "#e0fbff", fontWeight: "900", marginTop: 6 },

  // Split
  cardSplit: { backgroundColor: "#0b1220", borderWidth: 1, borderColor: "#1f2a44" },
  splitHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  splitDot: { width: 10, height: 10, borderRadius: 999, backgroundColor: "#f59e0b" },
  splitLabel: { color: "#fff", fontSize: 14, fontWeight: "900" },
  splitRow: { flexDirection: "row", gap: 10, marginBottom: 10 },
  splitBox: { flex: 1, backgroundColor: "#0f1a31", borderWidth: 1, borderColor: "#1f2a44", borderRadius: 18, padding: 12, overflow: "hidden" },
  splitBoxAccent: { position: "absolute", left: 0, top: 0, bottom: 0, width: 6, opacity: 0.9 },
  splitBoxTitle: { color: "#9aa7c2", fontWeight: "900", letterSpacing: 0.6 },
  splitBoxValue: { color: "#fff", fontWeight: "900", marginTop: 6 },
  splitFooter: { color: "#9aa7c2", marginTop: 2, fontSize: 12, fontWeight: "700" },

  // Ring
  cardRing: { backgroundColor: "#0b1220", borderWidth: 1, borderColor: "#1f2a44" },
  ringLabel: { color: "#e2e8f0", fontSize: 14, fontWeight: "900", marginBottom: 10 },
  ringWrap: { alignItems: "center", justifyContent: "center" },
  ringCenter: { position: "absolute", alignItems: "center" },
  ringTime: { color: "#fff", fontWeight: "900" },
  ringSub: { color: "#93c5fd", marginTop: 4, fontSize: 12, fontWeight: "700" },

  // Analog
  cardAnalog: { backgroundColor: "#0b0b0b", borderWidth: 1, borderColor: "#232323" },
  analogHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  analogLabel: { color: "#fff", fontSize: 14, fontWeight: "900" },
  analogBadge: { color: "#a78bfa", fontWeight: "900", letterSpacing: 1, fontSize: 12 },
  analogBody: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 10 },
  analogTextWrap: { flex: 1 },
  analogTime: { color: "#fff", fontWeight: "900" },
  analogSub: { color: "#a1a1aa", marginTop: 6, fontWeight: "700", fontSize: 12 },
});
