import * as React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./Home";
import Details from "./Details";
import Profile from "./Profile";

const HomeStack = createNativeStackNavigator();
// Nested HomeStackNavigator
export default function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="StackHome" component={Home} />
      <HomeStack.Screen name="StackDetails" component={Details} />
      <HomeStack.Screen name="Profile" component={Profile} />
    </HomeStack.Navigator>
  );
}