import React, { useState, useCallback, memo } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from "react-native";

const TodoItem = memo(({ item, onDelete }: { item: string; onDelete: () => void }) => {
  console.log("Rendering item:", item);
  return (
    <View style={styles.todoItem}>
      <Text style={styles.todoText}>{item}</Text>
      <Button title="Delete" onPress={onDelete} />
    </View>
  );
});

export default function App() {
  const [todos, setTodos] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const handleAdd = useCallback(() => {
    if (input.trim()) {
      setTodos((prev) => [...prev, input.trim()]);
      setInput("");
    }
  }, [input]);

  const handleDelete = useCallback(
    (index: number) => {
      setTodos((prev) => prev.filter((_, i) => i !== index));
    },
    [setTodos]
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Optimized Todo List</Text>

      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        placeholderTextColor="#4c3f3fff"
        value={input}
        onChangeText={setInput}
      />

      <Button title="Add Todo" onPress={handleAdd} />

      {/* 🟢 FlatList uses virtualization to render efficiently */}
      <FlatList
        data={todos}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TodoItem item={item} onDelete={() => handleDelete(index)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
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
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 2,
  },
  todoText: {
    fontSize: 16,
  },
});
