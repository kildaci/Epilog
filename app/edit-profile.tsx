import { useRouter } from "expo-router";
import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useUser } from "./context/UserContext";

export default function EditProfile() {
  const router = useRouter();
  const { user, setUser } = useUser();

  const [username, setUsername] = useState(user.username ?? "");
  const [bio, setBio] = useState(user.bio ?? "");

  const handleSave = () => {
    if (!username.trim()) return;

    setUser({
      ...user,
      username,
      bio,
      hasProfile: true, // 🔥 KRİTİK
    });

    router.replace("/"); // tabs → home
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profilini Düzenle</Text>

      <TextInput
        style={styles.input}
        placeholder="Kullanıcı adı"
        placeholderTextColor="#9ca3af"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={[styles.input, styles.bio]}
        placeholder="Bio"
        placeholderTextColor="#9ca3af"
        value={bio}
        onChangeText={setBio}
        multiline
      />

      <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
        <Text style={styles.primaryButtonText}>Devam Et</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    fontFamily: "Playfair",
    color: "#e5e7eb",
    textAlign: "center",
    marginBottom: 24,
  },
  input: {
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1e293b",
    borderRadius: 10,
    padding: 14,
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 14,
  },
  bio: {
    height: 90,
    textAlignVertical: "top",
  },
  primaryButton: {
    backgroundColor: "#6366f1",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Playfair",
  },
});
