import React, { useState } from "react";
import { View, Text, Button, TextInput } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AsyncStorageDemo() {
  const [token, setToken] = useState<string | null>(null);
  const [name,setName]= useState("");

  const saveToken = async () => {
    await AsyncStorage.setItem("userToken", name);
  };

  const getToken = async () => {
    const t = await AsyncStorage.getItem("userToken");
    setToken(t);
  };

  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{ fontWeight: "bold" }}>🔑 AsyncStorage</Text>
      <TextInput value={name} placeholder="Enter the name of token" placeholderTextColor="#888"  onChangeText={setName}></TextInput>
      <Button title="Save Token" onPress={saveToken} />
      <Text>

        
      </Text>
      <Button title="Get Token" onPress={getToken} />
      <Text>Token: {token}</Text>
    </View>
  );
}
