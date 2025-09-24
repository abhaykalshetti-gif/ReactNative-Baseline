import React from "react";
import { NavigationContainer,useNavigation } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Dashboard from "./DashBoard";
import Profile from "./Profile";
import { TouchableOpacity , Text, } from "react-native";

const Tab = createBottomTabNavigator();

export default function DrawerNavigator() {

  
const navigation= useNavigation();
  return (
    <Tab.Navigator
        screenOptions={{
          headerShown: true,
              headerRight: () => (
      <TouchableOpacity
        style={{ marginRight: 10 }}
        onPress={() => navigation.navigate("RootHome")}
      >
        <Text style={{ color: "blue", fontWeight: "bold" }}>🏠 Home</Text>
      </TouchableOpacity>
    ),
          tabBarActiveTintColor: "#007AFF",
          tabBarInactiveTintColor: "gray",
          tabBarStyle: { backgroundColor: "#f9f9f9" },
        }}
      >
        <Tab.Screen name="Dashboard" component={Dashboard} />
        <Tab.Screen name="Profile" component={Profile} />
      </Tab.Navigator>
  );
}
