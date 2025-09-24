import React from "react";
import { Button, Vibration } from "react-native";
import * as Notifications from "expo-notifications";


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: false, 
    shouldShowBanner: true, 
    shouldShowList: true,   
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});
export default function NotificationButton() {
  const scheduleNotification = async () => {
    await Notifications.requestPermissionsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Travel Buddy Reminder 🚀",
        body: "Don't forget to revisit your favorite place!",
      },
       trigger: {
      type: 'timeInterval',
      seconds: 5,          
      repeats: false,      
    },
    });

    Vibration.vibrate(300);
  };

  return <Button title="Set Reminder" onPress={scheduleNotification} />;
}
