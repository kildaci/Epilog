import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "./context/AuthContext";
import { useUser } from "./context/UserContext";

const MOCK_CONTEXTS = [
  "Breaking Bad",
  "Game of Thrones",
  "Dark",
  "Sherlock",
  "The Bear",
];

const MOCK_ENTRIES = [
  {
    id: "1",
    context: "Breaking Bad",
    author: "user1",
    text: "Breaking Bad televizyon tarihinin zirvesi.",
  },
  {
    id: "2",
    context: "Dark",
    author: "user2",
    text: "Dark izlerken beyin error verdi.",
  },
  {
    id: "3",
    context: "Sherlock",
    author: "user3",
    text: "Benedict efsane bir Sherlock.",
  },
];

export default function FeedScreen() {
  const { isGuest } = useAuth();
  const { user } = useUser();

  const [selectedContext, setSelectedContext] = useState("Breaking Bad");
  const [entry, setEntry] = useState("");

  const filteredEntries = MOCK_ENTRIES.filter(
    (e) => e.context === selectedContext,
  );

  return (
    <View style={styles.container}>
      {/* SOL – CONTEXT LIST */}
      <View style={styles.contextList}>
        <Text style={styles.contextTitle}>Popüler Konular</Text>

        {MOCK_CONTEXTS.map((item) => {
          const isActive = item === selectedContext;

          return (
            <TouchableOpacity
              key={item}
              onPress={() => setSelectedContext(item)}
              style={[styles.contextItem, isActive && styles.contextItemActive]}
            >
              <Text
                style={[
                  styles.contextText,
                  isActive && styles.contextTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ORTA – FEED */}
      <View style={styles.feed}>
        <Text style={styles.header}>
          {selectedContext} hakkında konuşulanlar
        </Text>

        {!isGuest && (
          <View style={styles.entryBox}>
            <TextInput
              placeholder="Bu dizi hakkında ne düşünüyorsun?"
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

        <FlatList
          data={filteredEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.entry}>
              <Text style={styles.author}>{item.author}</Text>
              <Text style={styles.entryText}>{item.text}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>Henüz bu dizi hakkında entry yok.</Text>
          }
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

  /* CONTEXT */
  contextList: {
    width: 160,
    borderRightWidth: 1,
    borderRightColor: "#1e293b",
    padding: 12,
  },
  contextTitle: {
    color: "#e5e7eb",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  contextItem: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 6,
  },
  contextItemActive: {
    backgroundColor: "#1e293b",
  },
  contextText: {
    color: "#9ca3af",
    fontSize: 14,
  },
  contextTextActive: {
    color: "#a5b4fc",
    fontWeight: "700",
  },

  /* FEED */
  feed: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 20,
    color: "#e5e7eb",
    marginBottom: 12,
    fontWeight: "700",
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
  empty: {
    color: "#64748b",
    marginTop: 20,
  },
});
