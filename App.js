import "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { NativeBaseProvider } from "native-base";
import React from "react";

import { HandlerNavigation } from "./src/navigations";
import { TimersProvider } from "./src/store/timersStore";
import { ThemeProvider, useTheme } from "./src/store/themeStore";

function AppInner() {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <NativeBaseProvider>
        <TimersProvider>
          <HandlerNavigation />
          <StatusBar style={theme.mode === "dark" ? "light" : "dark"} />
        </TimersProvider>
      </NativeBaseProvider>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
