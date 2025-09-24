import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";

export default function CachedImage() {
  return (
    <View style={styles.box}>
      <Text style={styles.heading}>⚡ Cached Remote Image</Text>
      <Image
        source="https://picsum.photos/400/300"
        style={styles.image}
        contentFit="cover"
        cachePolicy="disk"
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
    width: 250,
    height: 150,
    borderRadius: 10,
  },
});
