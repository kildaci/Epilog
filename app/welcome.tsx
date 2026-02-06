import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "./context/AuthContext";

export default function WelcomeScreen() {
  // Expo Router ile sayfa geçişlerini yönetmek için kullanılır
  const router = useRouter();
  const { guestLogin } = useAuth();

  return (
    <View style={styles.container}>
      {/* Uygulama başlığı */}
      <Text style={styles.title}>EpiLog</Text>

      {/* Alt açıklama / slogan */}
      <Text style={styles.subtitle}>
        Diziler hakkında düşüncelerini paylaş, başkalarının yorumlarını keşfet.
      </Text>

      {/* Butonlar */}
      <View style={styles.buttonGroup}>
        {/* Giriş Yap */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.primaryButtonText}>Giriş Yap</Text>
        </TouchableOpacity>

        {/* Üye Ol */}
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.secondaryButtonText}>Üye Ol</Text>
        </TouchableOpacity>

        {/* ✅ MISAFIR GIRISI – ASIL DÜZELTME */}
        <TouchableOpacity
          style={styles.guestButton}
          onPress={() => {
            guestLogin();
            router.replace("/"); // (tabs)
          }}
        >
          <Text style={styles.guestButtonText}>Misafir Olarak Devam Et</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a", // koyu arka plan (Netflix vibes)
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
  subtitle: {
    fontSize: 17,
    fontFamily: "Playfair",
    color: "#9ca3af",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 20,
  },
  buttonGroup: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: "#6366f1", // vurucu ana renk
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  primaryButtonText: {
    fontFamily: "Playfair",
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#6366f1",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  secondaryButtonText: {
    fontFamily: "Playfair",
    color: "#c7d2fe",
    fontSize: 18,
    fontWeight: "500",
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
});
