import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UseState from './UseState'
import UseEffect from './UseEffect'
import StateHome from './StateHome'
import ContextApp from './usecontext/ContextApp'
const RootStack = createNativeStackNavigator();

export default function App() {
  return (
      <RootStack.Navigator >
        <RootStack.Screen name="StateHome" component={StateHome} />
        <RootStack.Screen name="UseState" component={UseState} />
        <RootStack.Screen name="UseEffect" component={UseEffect} />
        <RootStack.Screen name="UseContext" component={ContextApp} />
      </RootStack.Navigator>
  );
}
