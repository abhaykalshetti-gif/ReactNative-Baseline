
import React, { useContext } from "react";
import { View, Text } from "react-native";
import { UserContext } from "./UserContext";

export default function Profile() {
  const userContext = useContext(UserContext);
  if (!userContext) return null;

  const { user } = userContext;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18 }}>👤 Name: {user.name}</Text>
      <Text style={{ fontSize: 16 }}>📧 Email: {user.email}</Text>
    </View>
  );
}
