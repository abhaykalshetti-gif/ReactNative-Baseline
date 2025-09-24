import React, { useRef, useEffect } from "react";
import { View, Text, StyleSheet, Animated, Button } from "react-native";

export default function AnimatedBox() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 1500,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    fadeIn();
  }, []);

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>✨ Animated API</Text>
      <Animated.View style={[styles.animatedBox, { opacity: fadeAnim }]} />
      <View style={styles.buttonRow}>
        <Button title="Fade In" onPress={fadeIn} />
        <Button title="Fade Out" onPress={fadeOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginVertical: 20,
    alignItems: "center",
  },
  heading: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  animatedBox: {
    width: 100,
    height: 100,
    backgroundColor: "skyblue",
    marginBottom: 10,
    borderRadius: 10,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
});
