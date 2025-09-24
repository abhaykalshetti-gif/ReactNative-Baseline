import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

const ThemeSwitcher: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDarkMode(true);
      setLoading(false);
    }, 5000);


    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading theme preference...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, darkMode ? styles.dark : styles.light]}>
      <Text style={styles.text}>
        Current Theme: {darkMode ? "🌙 Dark" : "☀️ Light"}
      </Text>
      <Button
        title={darkMode ? "Switch to Light" : "Switch to Dark"}
        onPress={() => setDarkMode(!darkMode)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  dark: {
    backgroundColor: "#121212",
  },
  light: {
    backgroundColor: "#f5f5f5",
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ThemeSwitcher;
