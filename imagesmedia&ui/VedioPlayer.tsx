import React, { useRef } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { Video, ResizeMode } from "expo-av";

export default function VideoPlayer() {
  const videoRef = useRef<Video>(null);

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>🎥 Video Playback</Text>
      <Video
        ref={videoRef}
        style={styles.video}
        source={{ uri: "https://www.w3schools.com/html/mov_bbb.mp4" }}
        useNativeControls
        resizeMode={ResizeMode.CONTAIN}
        isLooping
      />
      <Button
        title="Play Video"
        onPress={() => videoRef.current?.playAsync()}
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
  video: {
    width: 300,
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
});
