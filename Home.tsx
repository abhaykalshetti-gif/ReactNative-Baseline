import React from "react";
import { View, Text, Button, StyleSheet, ScrollView } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

const Home: React.FC = () => {
  const navigation = useNavigation();

  return (
    < ScrollView>
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home Screen</Text>

      <View style={styles.buttonWrapper}>
        <Button
          title="React Native Components"
          onPress={() => navigation.navigate("NativeComponents")}
        />
      </View>

      <View style={styles.buttonWrapper}>
        <Button
          title="React Native Stack Navigation"
          onPress={() => navigation.navigate("HomeStack")}
        />
      </View>

      <View style={styles.buttonWrapper}>
        <Button
          title="React Native Drawer Navigation"
          onPress={() => navigation.navigate("DrawerNavigator")}
        />
      </View>
      <View style={styles.buttonWrapper}>
        <Button
          title="React Native Tabs Navigation"
          onPress={() => navigation.navigate("TabsNavigator")}
        />
      </View>

       <View style={styles.buttonWrapper}>
        <Button
          title="React Native State And Data Management"
          onPress={() => navigation.navigate("StateManagement")}
        />
      </View>
       <View style={styles.buttonWrapper}>
      <Button
          title="React Native Networking and APIs implementation"
          onPress={() => navigation.navigate("UserList")}
        />
        </View>
        <View style={styles.buttonWrapper}>
      <Button
          title="React Native Forms & User Inputs"
          onPress={() => navigation.navigate("FormComponent")}
        />
        </View>
        <View style={styles.buttonWrapper}>
      <Button
          title="React Native Device Features"
          onPress={() => navigation.navigate("DeviceFeatures")}
        />
        </View>
        <View style={styles.buttonWrapper}>
      <Button
          title="React Native Images, Media and UI"
          onPress={() => navigation.navigate("ImagesMediaUi")}
        />
        </View>
        <View style={styles.buttonWrapper}>
      <Button
          title="React Native Offline Storage"
          onPress={() => navigation.navigate("StorageStackRoute")}
        />
        </View>
         <View style={styles.buttonWrapper}>
      <Button
          title="React Native Performance Optimization"
          onPress={() => navigation.navigate("PerformanceOptimization")}
        />
        </View>
      
    </View>
    </SafeAreaView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 30,
  },
  buttonWrapper: {
    width: "80%",
    marginVertical: 10,
    borderRadius: 8,
    overflow: "hidden", // makes Button respect rounded corners
    elevation: 2, // adds shadow on Android
  },
});

export default Home;
