import { StatusBar } from "expo-status-bar";
import { Pressable, Text, View, TextInput } from "react-native";
import { styles } from "../styles/styles";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

export default function Game() {
  const router = useRouter();
  const { difficult } = useLocalSearchParams();
  const [rango, setRango] = useState("");
  const [number, setNumber] = useState(0);
  const [challenge, setChallenge] = useState(0);
  const [intentos, setIntentos] = useState(0);

  useEffect(() => {
    if (difficult === "facil") {
      setRango("100");
      setChallenge(Math.floor(Math.random() * 100) + 1);
    } else if (difficult === "media") {
      setRango("10000");
      setChallenge(Math.floor(Math.random() * 10000) + 1);
    } else if (difficult === "dificil") {
      setRango("1000000");
      setChallenge(Math.floor(Math.random() * 1000000) + 1);
    } else if (difficult === "extrema") {
      setRango("100000000");
      setChallenge(Math.floor(Math.random() * 100000000) + 1);
    }
  }, [difficult]);

  const handleAdivinar = () => {
    if (!number) {
      alert("se requiere escribir un numero");
    } else if (number < challenge) {
      alert("el numero es mayor");
      setIntentos(intentos + 1);
    } else if (number > challenge) {
      alert("el numero es menor");
      setIntentos(intentos + 1);
    } else {
      setIntentos(intentos + 1);
      alert(`felicidades, adivinaste el numero en ${intentos} intentos`);
      router.push("/");
    }
  };
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.tittle}>
        Bienvenido, estas jugando en dificultad {difficult}
      </Text>
      <Text style={styles.subtittle}>
        introduzca un numero del 1 al {rango}
      </Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        placeholder="ingrese el numero"
        onChangeText={(e) => {
          setNumber(Number(e) || 0);
        }}
      ></TextInput>
      <Pressable style={styles.button} onPress={handleAdivinar}>
        <Text style={styles.subtittle}>Intentar</Text>
      </Pressable>
      <Text style={styles.subtittle}>Numero de intentos: {intentos}</Text>
    </View>
  );
}
