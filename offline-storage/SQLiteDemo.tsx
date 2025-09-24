import React, { useEffect, useState } from "react";
import { View, Text, Button, TextInput } from "react-native";
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("mydb.db");

export default function SQLiteDemo() {
  const [users, setUsers] = useState<any[]>([]);
  
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");

  useEffect(() => {
    db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        age INT
      );
    `);
  }, []);

  const deleteAllUsers = async () => {
  await db.runAsync("DELETE FROM users");
  setUsers([]); // clear local state
  alert("All users deleted!");
};

  const insertUser = async () => {
    await db.runAsync("INSERT INTO users (name, age) VALUES (?,?)", [name, age]);
  };

  const fetchUsers = async () => {
    const result = await db.getAllAsync("SELECT * FROM users");
    setUsers(result);
  };

  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{ fontWeight: "bold" }}>📊 SQLite (Expo SDK 54)</Text>
      <TextInput value={name} placeholder="Enter name" placeholderTextColor="#888"  onChangeText={setName}></TextInput>
      <TextInput value={age} placeholder="Enter age" placeholderTextColor="#888"  onChangeText={setAge}></TextInput>
      <Button title="Insert User" onPress={insertUser} />
      <Text>

      </Text>
      <Button title="Fetch Users" onPress={fetchUsers} />
      
      <Text>

      </Text>

      <Button title="Delete All Users" color="red" onPress={deleteAllUsers} />

      {users.map((u) => (
        <Text key={u.id}>
          {u.name} - {u.age}
        </Text>
      ))}

    </View>
  );
}
