import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TimersListScreen } from "../../screens/Timers";
import { screens } from "../../utils";

const Stack = createNativeStackNavigator();

export function TimersNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screens.tab.timers.list} component={TimersListScreen} />
    </Stack.Navigator>
  );
}
