import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export default function LocalRemoteImages() {
  return (
    <View style={styles.box}>
      <Text style={styles.heading}>🖼 Local & Remote Images</Text>

      {/* Local Image */}
      <Image
        source={require("../assets/image.png")}
        style={styles.image}
      />

      {/* Remote Image */}
      <Image
        source={{ uri: "https://picsum.photos/200/300" }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginVertical: 15,
    alignItems: "center",
  },
  heading: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  image: {
    width: 200,
    height: 120,
    marginBottom: 10,
    borderRadius: 8,
  },
});
