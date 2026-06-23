import { StatusBar } from "expo-status-bar";
import { Pressable, Text, View } from "react-native";
import { styles } from "../styles/styles";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function App() {
  const [difficult, setDifficult] = useState("");
  console.log(difficult);
  const router = useRouter();
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.tittle}>
        Bienvenido al juego de adivinar el numero
      </Text>
      <Text style={styles.subtittle}>selecciona tu dificultad: </Text>
      <Pressable
        style={styles.button}
        onPress={() => {
          router.push({
            pathname: "/game",
            params: { difficult: "facil" },
          });
        }}
      >
        <Text style={styles.subtittle}>Facil</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => {
          router.push({
            pathname: "/game",
            params: { difficult: "media" },
          });
        }}
      >
        <Text style={styles.subtittle}>Medio</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => {
          router.push({
            pathname: "/game",
            params: { difficult: "dificil" },
          });
        }}
      >
        <Text style={styles.subtittle}>Dificil</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => {
          router.push({
            pathname: "/game",
            params: { difficult: "extrema" },
          });
        }}
      >
        <Text style={styles.subtittle}>Extremo</Text>
      </Pressable>
    </View>
  );
}
