
import React, { useContext, useState } from "react";
import { View, Button,TextInput, StyleSheet } from "react-native";
import { UserContext } from "./UserContext";

export default function UpdateProfile() {
  const userContext = useContext(UserContext);
  if (!userContext) return null;

  const [name,setName]= useState("");
  const [email,setEmail]= useState("");
  const { updateUser } = userContext;

  return (
    <View style={{ padding: 20 }}>
         <TextInput
                style={styles.input}
                placeholder="Enter Name"
                placeholderTextColor="#888" 
                value={name}
                onChangeText={setName}
                
              />
              <TextInput
                style={styles.input}
                placeholder="Enter email"
                placeholderTextColor="#888" 
                value={email}
                onChangeText={setEmail}
             keyboardType="email-address"
              />
      <Button
        title="Update User Info"
        onPress={() => updateUser(name, email)}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "white",
  },
});