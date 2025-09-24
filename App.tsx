import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList, HomeStackParamList } from "./types";
import Home from "./Home";
import HomeStackNavigator from './stacknavigator/StackNavigator'
import DrawerNavigator from './drawernavigator/DrawerNavigator'
import NativeComponents from "./NativeComponents"
import TabsNavigator from "./tabsnavigator/TabsNavigator"
import StateComponent from './statemanagement/StateComponent'
import UserList from "./networking&apis/UserList";
import FormComponent from "./forms&input/FormComponent"
import DeviceApp from "./devicefeatures/DeviceApp"
import ImagesMediaUi from "./imagesmedia&ui/ImagesMediaUi"
import StorageStackRoute from "./offline-storage/StorageStackRoute";
import ToDoList from "./performance-optimization/ToDoList"

const RootStack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <RootStack.Navigator >
        <RootStack.Screen name="RootHome" component={Home} />
         <RootStack.Screen name="NativeComponents" component={NativeComponents} />
        <RootStack.Screen
          name="HomeStack"
          component={HomeStackNavigator}
          options={{ headerShown: false }}
        />
       <RootStack.Screen
          name="DrawerNavigator"
          component={DrawerNavigator}
          options={{ headerShown: false }}
        />
         <RootStack.Screen
          name="TabsNavigator"
          component={TabsNavigator}
          options={{ headerShown: false }}
        />
 <RootStack.Screen
          name="StateManagement"
          component={StateComponent}
          options={{ headerShown: false }}
        />
<RootStack.Screen
          name="UserList"
          component={UserList}
    
        />
        <RootStack.Screen
          name="FormComponent"
          component={FormComponent}
    options={{title:"Forms & User Input"}}
        />
        <RootStack.Screen
          name="DeviceFeatures"
          component={DeviceApp}
    options={{title:"Device features"}}
        />
        <RootStack.Screen
          name="ImagesMediaUi"
          component={ImagesMediaUi}
    options={{title:"Images Media & Animated UIs"}}
        />
         <RootStack.Screen
          name="StorageStackRoute"
          component={StorageStackRoute}
    options={{title:"Offline and Storage",headerShown: false }}
        />
         <RootStack.Screen
          name="PerformanceOptimization"
          component={ToDoList}
    options={{title:"Performance Optimization"}}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
