import React from "react";
import { View, Text, StyleSheet } from "react-native";

export function TimerDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Esta pantalla ya no se usa (cronómetro fijo).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0b0b", alignItems: "center", justifyContent: "center", padding: 16 },
  text: { color: "#fff" },
});
