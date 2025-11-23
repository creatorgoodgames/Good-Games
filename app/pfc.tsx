import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CHOICES = [
  { key: "pierre", label: "🪨 Pierre" },
  { key: "feuille", label: "📄 Feuille" },
  { key: "ciseaux", label: "✂️ Ciseaux" },
];

const MAX_ROUNDS = 10;

export default function PFC() {
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [roundNumber, setRoundNumber] = useState(1);
  const [choicesText, setChoicesText] = useState("");
  const [resultText, setResultText] = useState("");
  const [finalMessage, setFinalMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);

  function computerPlay() {
    const index = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[index].key;
  }

  function emoji(choiceKey: string) {
    if (choiceKey === "pierre") return "🪨 Pierre";
    if (choiceKey === "feuille") return "📄 Feuille";
    if (choiceKey === "ciseaux") return "✂️ Ciseaux";
    return choiceKey;
  }

  function updateGlobalStats(result: "win" | "loss" | "draw") {
    if (result === "win") setWins(w => w + 1);
    if (result === "loss") setLosses(l => l + 1);
    if (result === "draw") setDraws(d => d + 1);
  }

  function endGame() {
    setGameOver(true);

    if (playerScore > computerScore) {
      setFinalMessage("🏆 Tu gagnes la partie !");
      updateGlobalStats("win");
    } else if (playerScore < computerScore) {
      setFinalMessage("😈 L’ordi gagne !");
      updateGlobalStats("loss");
    } else {
      setFinalMessage("🤝 Égalité !");
      updateGlobalStats("draw");
    }
  }

  function playRound(choice: string) {
    if (gameOver) return;

    const computerChoice = computerPlay();

    setChoicesText(
      `Tu : ${emoji(choice)} | Ordi : ${emoji(computerChoice)}`
    );

    if (choice === computerChoice) {
      setResultText("Égalité 😐");
    } else {
      const playerWins =
        (choice === "pierre" && computerChoice === "ciseaux") ||
        (choice === "ciseaux" && computerChoice === "feuille") ||
        (choice === "feuille" && computerChoice === "pierre");

      if (playerWins) {
        setPlayerScore(s => s + 1);
        setResultText("Tu gagnes 🎉");
      } else {
        setComputerScore(s => s + 1);
        setResultText("L’ordi gagne 😈");
      }
    }

    setRoundNumber(r => {
      const next = r + 1;
      if (next > MAX_ROUNDS) {
        endGame();
        return MAX_ROUNDS;
      }
      return next;
    });
  }

  function restart() {
    setPlayerScore(0);
    setComputerScore(0);
    setRoundNumber(1);
    setChoicesText("");
    setResultText("");
    setFinalMessage("");
    setGameOver(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✂️ Pierre-Feuille-Ciseaux</Text>

      <Text style={styles.round}>Manche : {roundNumber} / {MAX_ROUNDS}</Text>

      <View style={styles.row}>
        {CHOICES.map((c) => (
          <TouchableOpacity
            key={c.key}
            onPress={() => playRound(c.key)}
            style={[styles.choice, gameOver && { opacity: 0.4 }]}
            disabled={gameOver}
          >
            <Text style={styles.choiceText}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.info}>{choicesText}</Text>
      <Text style={styles.result}>{resultText}</Text>

      <Text style={styles.info}>Toi : {playerScore}</Text>
      <Text style={styles.info}>Ordi : {computerScore}</Text>

      <Text style={styles.final}>{finalMessage}</Text>

      <TouchableOpacity style={styles.restart} onPress={restart}>
        <Text>Recommencer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 10 },
  round: { marginBottom: 10 },
  row: { flexDirection: "row", gap: 10, marginVertical: 15 },
  choice: { backgroundColor: "#007bff", padding: 10, borderRadius: 10 },
  choiceText: { color: "white", fontSize: 18 },
  info: { marginTop: 10 },
  result: { fontWeight: "bold", marginTop: 5 },
  final: { fontSize: 22, fontWeight: "bold", marginTop: 10 },
  restart: {
    marginTop: 20,
    backgroundColor: "#ddd",
    padding: 12,
    borderRadius: 10,
  }
});