import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import LocalRemoteImages from "./LocalRemoteImages";
import CachedImage from "./CachedImage";
import VideoPlayer from "./VedioPlayer";
import AnimatedBox from "./AnimatedBox";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎬 Media Showcase App</Text>

      <LocalRemoteImages />
      <CachedImage />
      <VideoPlayer />
      <AnimatedBox />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f0f4f8",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
