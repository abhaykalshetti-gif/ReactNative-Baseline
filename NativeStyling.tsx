import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Flexbox Row */}
      <View style={styles.row}>
        <View style={styles.box1}>
          <Text style={styles.text}>Box 1</Text>
        </View>
        <View style={styles.box2}>
          <Text style={styles.text}>Box 2</Text>
        </View>
        <View style={styles.box3}>
          <Text style={styles.text}>Box 3</Text>
        </View>
      </View>

      {/* Flexbox Column */}
      <View style={styles.column}>
        <View style={styles.box1}>
          <Text style={styles.text}>Column Box 1</Text>
        </View>
        <View style={styles.box2}>
          <Text style={styles.text}>Column Box 2</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // full screen
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  row: {
    flexDirection: "row", // horizontal layout
    justifyContent: "space-between", // space between boxes
    marginBottom: 20,
  },
  column: {
    flexDirection: "column", // vertical layout
    alignItems: "center", // center horizontally
  },
  box1: {
    flex: 1,
    backgroundColor: "#ff9999",
    padding: 20,
    margin: 5,
    alignItems: "center",
  },
  box2: {
    flex: 1,
    backgroundColor: "#99ff99",
    padding: 20,
    margin: 5,
    alignItems: "center",
  },
  box3: {
    flex: 1,
    backgroundColor: "#9999ff",
    padding: 20,
    margin: 5,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
  },
});
