import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DesignsGalleryScreen } from "../../screens/Designs";
import { screens } from "../../utils";

const Stack = createNativeStackNavigator();

export function DesignsNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={screens.tab.designs.gallery} component={DesignsGalleryScreen} />
    </Stack.Navigator>
  );
}
