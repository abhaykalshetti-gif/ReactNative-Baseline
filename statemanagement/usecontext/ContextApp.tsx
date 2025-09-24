// App.tsx
import React from "react";
import { UserProvider } from "./UserContext";
import Profile from "./Profile";
import UpdateProfile from "./UpdateProfile";
import { View } from "react-native";

export default function App() {
  return (
    <UserProvider>
      <View style={{ flex: 1 }}>
        <Profile />
        <UpdateProfile />
      </View>
    </UserProvider>
  );
}
