import { useRouter } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "./context/AuthContext";

export default function Register() {
  const router = useRouter();
  const { login, guestLogin } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!username || !email || !password) return;

    login(); // kullanıcı login oldu
    router.replace("/edit-profile"); // 🔥 register sonrası zorunlu ekran
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#9ca3af"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#9ca3af"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#9ca3af"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.primaryButton} onPress={handleRegister}>
        <Text style={styles.primaryButtonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.guestButton} onPress={guestLogin}>
        <Text style={styles.guestButtonText}>Continue as Guest</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 40,
    fontWeight: "700",
    fontFamily: "Playfair",
    color: "#e5e7eb",
    textAlign: "center",
    marginBottom: 12,
  },

  input: {
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1e293b",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 14,
  },

  primaryButton: {
    backgroundColor: "#6366f1",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  primaryButtonText: {
    fontFamily: "Playfair",
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  guestButton: {
    paddingVertical: 10,
    alignItems: "center",
  },
  guestButtonText: {
    fontFamily: "Playfair",
    color: "#9ca3af",
    fontSize: 14,
  },

  link: {
    color: "#a5b4fc",
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
  },
});
