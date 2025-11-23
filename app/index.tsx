import { Link } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

export default function Home() {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 1200 });
    scale.value = withTiming(1, { duration: 1200 });
  }, []);

  const animatedLogo = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }]
    };
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Bienvenue</Text>
      <Text style={styles.subtitle}>dans ton application de mini-jeux</Text>

      <Animated.View style={animatedLogo}>
        <Image 
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/1048/1048948.png" }} 
          style={styles.logo}
        />
      </Animated.View>

      <Link href="/menu" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>▶️ Commencer</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:"center", alignItems:"center", padding:20 },
  title:{ fontSize:36, fontWeight:"bold", marginBottom:10 },
  subtitle:{ fontSize:18, marginBottom:30, color:"#555" },
  logo:{ width:150, height:150, marginBottom:40 },
  button:{
    backgroundColor:"#28a745",
    paddingVertical:15,
    paddingHorizontal:25,
    borderRadius:10
  },
  buttonText:{ fontSize:22, color:"white", fontWeight:"bold" }
});
