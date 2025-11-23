import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Menu() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎮 Menu des Jeux</Text>

      <Link href="/pfc" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>✂️ Pierre-Feuille-Ciseaux</Text></TouchableOpacity>
      </Link>

      <Link href="/morpion" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>⭕ Morpion</Text></TouchableOpacity>
      </Link>

      <Link href="/memory" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🃏 Memory</Text></TouchableOpacity>
      </Link>

      <Link href="/drapeau" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🌍 Jeu du Drapeau</Text></TouchableOpacity>
      </Link>

      <Link href="/pendu" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🔤 Le Pendu</Text></TouchableOpacity>
      </Link>

      <Link href="/calcul" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🧠 Calcul Mental</Text></TouchableOpacity>
      </Link>

      <Link href="/paires" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🧩 Jeu de Paires</Text></TouchableOpacity>
      </Link>

      <Link href="/tapspeed" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>⚡ Tap Speed Test</Text></TouchableOpacity>
      </Link>

      <Link href="/justeprix" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🎯 Juste Prix</Text></TouchableOpacity>
      </Link>

      <Link href="/animal" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🐾 Devine l'Animal</Text></TouchableOpacity>
      </Link>

      <Link href="/labyrinthe" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.text}>🌀 Mini Labyrinthe</Text></TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:"center", alignItems:"center", padding:20 },
  title:{ fontSize:32, fontWeight:"bold", marginBottom:30 },
  button:{
    backgroundColor:"#007bff",
    padding:15,
    marginBottom:12,
    width:"80%",
    borderRadius:10,
    alignItems:"center"
  },
  text:{ color:"#fff", fontSize:18 }
});
