import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

const Home: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home Screen</Text>

      <View style={styles.buttonWrapper}>
        <Button
          title="UseState hook implementation"
          onPress={() => navigation.navigate("UseState")}
        />
      </View>

       <View style={styles.buttonWrapper}>
        <Button
          title="UseEffect hook implementation"
          onPress={() => navigation.navigate("UseEffect")}
        />
      </View>

      <View style={styles.buttonWrapper}>
        <Button
          title="Usecontext hook implementation"
          onPress={() => navigation.navigate("UseContext")}
        />
      </View>
    </View>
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
