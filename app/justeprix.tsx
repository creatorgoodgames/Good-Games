import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function JustePrix() {
  const [secret] = useState(Math.floor(Math.random() * 100) + 1);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [tries, setTries] = useState(0);

  function check() {
    const num = parseInt(input);

    if (isNaN(num)) {
      setMessage("❌ Entre un nombre !");
      return;
    }

    setTries(tries + 1);

    if (num < secret) setMessage("🔼 Plus !");
    else if (num > secret) setMessage("🔽 Moins !");
    else setMessage(`🎉 Bravo ! Trouvé en ${tries + 1} essais !`);

    setInput("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 Le Juste Prix</Text>
      <Text style={styles.subtitle}>Nombre entre 1 et 100</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Devine..."
        value={input}
        onChangeText={setInput}
      />

      <TouchableOpacity style={styles.button} onPress={check}>
        <Text style={styles.buttonText}>Valider</Text>
      </TouchableOpacity>

      <Text style={styles.message}>{message}</Text>
      <Text style={styles.tries}>Essais : {tries}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:"center", alignItems:"center", padding:20 },
  title:{ fontSize:30, fontWeight:"bold", marginBottom:10 },
  subtitle:{ fontSize:18, marginBottom:20 },
  input:{
    borderWidth:1, borderColor:"#aaa",
    width:"60%", padding:10, borderRadius:10,
    textAlign:"center", fontSize:20, marginBottom:20
  },
  button:{
    backgroundColor:"#007bff",
    padding:12, width:"60%",
    borderRadius:10, alignItems:"center",
  },
  buttonText:{ color:"white", fontSize:18 },
  message:{ fontSize:22, marginTop:20 },
  tries:{ fontSize:18, marginTop:10 }
});
