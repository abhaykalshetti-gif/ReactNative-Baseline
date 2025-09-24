import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Button,
  StyleSheet,
  Keyboard,
} from "react-native";
import axios from "axios";

type Meaning = {
  partOfSpeech: string;
  definitions: { definition: string; example?: string }[];
};

type WordData = {
  word: string;
  phonetic?: string;
  meanings: Meaning[];
};

export default function DictionaryApp() {
  const [word, setWord] = useState<string>("hello");
  const [data, setData] = useState<WordData[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDefinition = async () => {
    if (!word.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await axios.get<WordData[]>(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word.trim()}`
      );
      setData(res.data);
    } catch (err) {
      console.error(err);
      setError("❌ Could not fetch definition. Try again.");
    } finally {
      setLoading(false);
      Keyboard.dismiss();
    }
  };

  const renderMeaning = ({ item }: { item: Meaning }) => (
    <View style={styles.meaningBox}>
      <Text style={styles.partOfSpeech}>{item.partOfSpeech}</Text>
      {item.definitions.map((def, idx) => (
        <View key={idx} style={styles.definition}>
          <Text style={styles.defText}>• {def.definition}</Text>
          {def.example && <Text style={styles.example}>Eg: {def.example}</Text>}
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📖 Dictionary App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a word (e.g. world)"
        placeholderTextColor="#888"
        value={word}
        onChangeText={setWord}
        onSubmitEditing={fetchDefinition}
      />

      <Button title="Search" onPress={fetchDefinition} />

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="blue" />
          <Text>Fetching definition...</Text>
        </View>
      )}

      
      {error && (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <Button title="Retry" onPress={fetchDefinition} />
        </View>
      )}

      {data && !loading && !error && (
        <FlatList
          data={data[0].meanings}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderMeaning}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  center: {
    marginTop: 20,
    alignItems: "center",
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
  meaningBox: {
    marginVertical: 10,
    padding: 12,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  partOfSpeech: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
    color: "#333",
  },
  definition: {
    marginVertical: 4,
  },
  defText: {
    fontSize: 15,
    color: "#000",
  },
  example: {
    fontSize: 13,
    fontStyle: "italic",
    color: "#555",
    marginLeft: 8,
  },
});
