import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";

export default function OfflineSyncDemo() {
  const [status, setStatus] = useState("Idle");

  const fakeApiCall = (data: any) =>
    new Promise((resolve) => {
      setTimeout(() => {
        console.log("Sent to server:", data);
        resolve(true);
      }, 1000);
    });

  const savePost = async () => {
    const post = { title: "My Post", body: "Hello World!" };
    const state = await NetInfo.fetch();

    if (!state.isConnected) {
      await AsyncStorage.setItem("pendingPost", JSON.stringify(post));
      setStatus("Saved offline 🚫");
    } else {
      await fakeApiCall(post);
      setStatus("Sent online ✅");
    }
  };

  const syncPending = async () => {
    const pending = await AsyncStorage.getItem("pendingPost");
    if (pending) {
      await fakeApiCall(JSON.parse(pending));
      await AsyncStorage.removeItem("pendingPost");
      setStatus("Synced ✅");
    }
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) {
        syncPending();
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{ fontWeight: "bold" }}>📡 Offline Sync</Text>
      <Button title="Save Post" onPress={savePost} />
      <Text>Status: {status}</Text>
    </View>
  );
}
