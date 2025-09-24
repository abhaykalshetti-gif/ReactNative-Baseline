import React from "react";
import { Button } from "react-native";
import * as Haptics from "expo-haptics";

export default function SaveButton() {
  const handleSave = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    alert("Saved successfully ✅");
  };

  return <Button title="Save Place" onPress={handleSave} />;
}
