import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
const Home = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home Screen</Text>
       <View style={styles.buttonWrapper}>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("StackDetails")}
      />
      </View>
      <View style={styles.buttonWrapper}>
      <Button
        title="Go to Profile "
        onPress={() => navigation.navigate("Profile")}
      />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e6f7ff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#333",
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
