import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

import { NavigationContainer,useNavigation } from "@react-navigation/native";
import DrawerComponent from './Drawer'
import Dashboard from "./DashBoard";
import DrawerProfile from "./DrawerProfile"
import { TouchableOpacity , Text} from "react-native";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {

  const navigation = useNavigation();
  return (
    <Drawer.Navigator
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
      <Drawer.Screen
        name="Drawer"
        component={DrawerComponent}
      />
      <Drawer.Screen
        name="DashBoard"
        component={Dashboard}
      />
      <Drawer.Screen
        name="DrawerProfile"
        component={DrawerProfile}
      />
    </Drawer.Navigator>
  );
}
