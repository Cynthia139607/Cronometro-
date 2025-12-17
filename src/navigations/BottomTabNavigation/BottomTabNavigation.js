import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Icon } from "native-base";

import { TimersNavigation, DesignsNavigation, SettingsNavigation } from "../stacks";
import { screens } from "../../utils";
import { styles } from "./BottomTabNavigation.styles";

const Tab = createBottomTabNavigator();

export function BottomTabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,
        tabBarInactiveTintColor: "#646464",
        tabBarActiveTintColor: "#0891b2",
        tabBarIcon: ({ color, size }) => screenIcon(route, color, size),
      })}
    >
      <Tab.Screen name={screens.tab.timers.root} component={TimersNavigation} options={{ title: "" }} />
      <Tab.Screen name={screens.tab.designs.root} component={DesignsNavigation} options={{ title: "" }} />
      <Tab.Screen name={screens.tab.settings.root} component={SettingsNavigation} options={{ title: "" }} />
    </Tab.Navigator>
  );
}

function screenIcon(route, color, size) {
  let iconName = "timer";
  if (route.name === screens.tab.designs.root) iconName = "palette-outline";
  if (route.name === screens.tab.settings.root) iconName = "cog-outline";
  return <Icon as={MaterialCommunityIcons} name={iconName} color={color} size={size} />;
}
