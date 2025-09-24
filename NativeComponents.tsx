import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  SectionList,
  TouchableOpacity,
  Button,
  StyleSheet,
  TextInput,
  Switch,
  Pressable,
  ActivityIndicator,
  Modal,
  Alert,
  RefreshControl,
} from "react-native";

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [isEnabled, setIsEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const flatListData = ["Apple", "Banana", "Cherry", "Grapes"];
  const sectionListData = [
    { title: "Fruits", data: ["Mango", "Orange", "Pineapple"] },
    { title: "Vegetables", data: ["Carrot", "Potato", "Tomato"] },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert("Refreshed!");
    }, 2000);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Text + Image */}
      <Text style={styles.title}>React Native Core Components 🚀</Text>
      <Image
        source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
        style={styles.image}
      />

      {/* TextInput */}
      <Text style={styles.heading}>TextInput Example</Text>
      <TextInput
        style={styles.input}
        placeholder="Type something..."
        placeholderTextColor="#888"
        value={text}
        onChangeText={setText}
      />
      <Text>Entered Text: {text}</Text>

      {/* Switch */}
      <Text style={styles.heading}>Switch Example</Text>
      <Switch value={isEnabled} onValueChange={setIsEnabled} />
      <Text>{isEnabled ? "Switch ON" : "Switch OFF"}</Text>

      {/* FlatList */}
      <Text style={styles.heading}>FlatList Example</Text>
      <FlatList
        data={flatListData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.listItem}>{item}</Text>}
      />

      {/* SectionList */}
      <Text style={styles.heading}>SectionList Example</Text>
      <SectionList
        sections={sectionListData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.listItem}>{item}</Text>}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
      />

      {/* TouchableOpacity */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>alert("TouchableOpacity Pressed!")}
      >
        <Text style={styles.buttonText}>TouchableOpacity</Text>
      </TouchableOpacity>

      {/* Pressable */}
      <Pressable
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? "darkblue" : "blue" },
        ]}
        onPress={() => alert("Pressable Pressed!")}
      >
        <Text style={styles.buttonText}>Pressable</Text>
      </Pressable>

      {/* Button */}
      <Button title={`Count: ${count}`} onPress={() => setCount(count + 1)} />

      {/* ActivityIndicator */}
      <Text style={styles.heading}>ActivityIndicator Example</Text>
      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <Button
          title="Show Loader"
          onPress={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 2000);
          }}
        />
      )}

      {/* Modal */}
      <Text style={styles.heading}>Modal Example</Text>
      <Button title="Open Modal" onPress={() => setModalVisible(true)} />
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>This is a Modal 🎉</Text>
            <Button title="Close" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  image: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginBottom: 20,
  },
  heading: {
    fontSize: 18,
    marginTop: 20,
    fontWeight: "600",
  },
  listItem: {
    padding: 5,
    fontSize: 16,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "bold",
    backgroundColor: "#eee",
    padding: 5,
  },
  button: {
    backgroundColor: "blue",
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  input: {
     width: "100%",
    padding: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: "#fff",
    color: "#000", 
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalBox: {
    width: 250,
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    alignItems: "center",
  },
  modalText: {
    marginBottom: 10,
    fontSize: 16,
    fontWeight: "500",
  },
});
