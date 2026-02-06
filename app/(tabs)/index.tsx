import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UserContext";

const MOCK_CONTEXTS = [
  "Breaking Bad",
  "Game of Thrones",
  "Dark",
  "Sherlock",
  "The Bear",
];

const MOCK_ENTRIES = [
  { id: "1", author: "user1", text: "Breaking Bad efsane." },
  { id: "2", author: "user2", text: "Dark çok karışık ama güzel." },
];

export default function FeedScreen() {
  const { isGuest } = useAuth();
  const { user } = useUser();

  const [entry, setEntry] = useState("");

  return (
    <View style={styles.container}>
      {/* SAĞ – CONTEXT LIST */}
      <View style={styles.contextList}>
        <Text style={styles.contextTitle}>Popüler Diziler</Text>
        {MOCK_CONTEXTS.map((item) => (
          <Text key={item} style={styles.contextItem}>
            #{item}
          </Text>
        ))}
      </View>

      {/* ORTA – FEED */}
      <View style={styles.feed}>
        <Text style={styles.header}>
          {isGuest ? "Misafir Akışı" : `Merhaba ${user.username}`}
        </Text>

        {/* ENTRY INPUT */}
        {!isGuest && (
          <View style={styles.entryBox}>
            <TextInput
              placeholder="Bir şeyler yaz..."
              placeholderTextColor="#9ca3af"
              value={entry}
              onChangeText={setEntry}
              style={styles.input}
            />
            <TouchableOpacity style={styles.sendButton}>
              <Text style={styles.sendText}>Gönder</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ENTRY LIST */}
        <FlatList
          data={MOCK_ENTRIES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.entry}>
              <Text style={styles.author}>{item.author}</Text>
              <Text style={styles.entryText}>{item.text}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#0f172a",
  },

  contextList: {
    width: 140,
    borderRightWidth: 1,
    borderRightColor: "#1e293b",
    padding: 12,
  },
  contextTitle: {
    color: "#e5e7eb",
    fontWeight: "700",
    marginBottom: 10,
  },
  contextItem: {
    color: "#9ca3af",
    marginBottom: 6,
  },

  feed: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 20,
    color: "#e5e7eb",
    marginBottom: 12,
  },

  entryBox: {
    flexDirection: "row",
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: "#020617",
    borderRadius: 8,
    padding: 10,
    color: "#e5e7eb",
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: "#6366f1",
    paddingHorizontal: 14,
    justifyContent: "center",
    borderRadius: 8,
  },
  sendText: {
    color: "#fff",
    fontWeight: "700",
  },

  entry: {
    backgroundColor: "#020617",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  author: {
    color: "#a5b4fc",
    fontWeight: "700",
    marginBottom: 4,
  },
  entryText: {
    color: "#e5e7eb",
  },
});
