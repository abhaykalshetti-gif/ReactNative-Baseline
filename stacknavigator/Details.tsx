import React from "react";
import { View, Text , StyleSheet} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../types";

const Details = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Details Screen</Text>
      <Text style={styles.text}>Item ID: </Text>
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
});


export default Details;
