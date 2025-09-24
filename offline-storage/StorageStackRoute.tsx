import * as React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorageDemo from "./AsyncStorageDemo";
import OfflineSyncDemo from "./OfflineSyncDemo";
import SQLiteDemo from "./SQLiteDemo";
import OfflineStorage from "./OfflineStorage"

const HomeStack = createNativeStackNavigator();
// Nested HomeStackNavigator
export default function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="OfflineStorage" component={OfflineStorage} />
      <HomeStack.Screen name="AsyncStorageDemo" component={AsyncStorageDemo} />
      <HomeStack.Screen name="OfflineSyncDemo" component={OfflineSyncDemo} />
      <HomeStack.Screen name="SQLiteDemo" component={SQLiteDemo} />
    </HomeStack.Navigator>
  );
}