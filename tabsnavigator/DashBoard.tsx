import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Dashboard: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Dashboard Screen</Text>
      <Text style={styles.text}>Welcome to your dashboard!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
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

export default Dashboard;
