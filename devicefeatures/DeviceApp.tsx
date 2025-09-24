import React from "react";
import { View, StyleSheet, Text, ScrollView } from "react-native";
import CameraPicker from "./CameraPicker";
import LocationMap from "./LocationMap";
import NotificationButton from "./NotificationButton";
import SaveButton from "./SaveButton";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🌍 Travel Buddy</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📸 Capture Memories</Text>
        <CameraPicker />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🗺 Find Your Location</Text>
        <LocationMap />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🔔 Plan Reminders</Text>
        <NotificationButton />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>💾 Save Trip</Text>
        <SaveButton />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f9fafb",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#1e3a8a",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4, // for Android shadow
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#374151",
  },
});
