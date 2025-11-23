import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Reflexe() {
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("Clique quand ça devient vert !");
  const [startTime, setStartTime] = useState(0);

  function start() {
    setMessage("🟥 Attends...");
    setReady(false);

    const delay = Math.random() * 3000 + 1000;

    setTimeout(() => {
      setMessage("🟩 GO !");
      setReady(true);
      setStartTime(Date.now());
    }, delay);
  }

  function press() {
    if (!ready) {
      setMessage("❌ Trop tôt !");
      return;
    }

    const time = Date.now() - startTime;
    setMessage(`⚡ Temps : ${time} ms`);
    setReady(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚡ Jeu de Réflexe</Text>

      <TouchableOpacity style={styles.zone} onPress={press}>
        <Text style={styles.zoneText}>{message}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={start}>
        <Text style={styles.btnText}>Démarrer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 30 },
  zone: {
    width: "90%", height: 150,
    backgroundColor: "#ddd", justifyContent: "center",
    alignItems: "center", borderRadius: 10, marginBottom: 20
  },
  zoneText: { fontSize: 20 },
  button: {
    backgroundColor: "#007bff",
    padding: 15, borderRadius: 10, width: "80%",
    alignItems: "center",
  },
  btnText: { color: "white", fontSize: 20, fontWeight: "bold" }
});
