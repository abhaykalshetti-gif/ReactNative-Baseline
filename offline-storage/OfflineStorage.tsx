
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const navigation = useNavigation();

  return (
     <SafeAreaView style={{ flex: 1, padding: 20 }}>
    <View style={styles.container}>
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
               🚀 Offline & Storage Demo </Text>
       <View style={styles.buttonWrapper}>
      <Button
        title="Async Storage Demo"
        onPress={() => navigation.navigate("AsyncStorageDemo")}
      />
      </View>
      <View style={styles.buttonWrapper}>
      <Button
        title="SQLiteDemo"
        onPress={() => navigation.navigate("SQLiteDemo")}
      />
      </View>
       <View style={styles.buttonWrapper}>
      <Button
        title="Offline SyncDemo "
        onPress={() => navigation.navigate("OfflineSyncDemo")}
      />
      </View>
    </View>
    </SafeAreaView>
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
  
  buttonWrapper: {
    width: "80%",
    marginVertical: 10,
    borderRadius: 8,
    overflow: "hidden", // makes Button respect rounded corners
    elevation: 2, // adds shadow on Android
  },
});

export default Home;
