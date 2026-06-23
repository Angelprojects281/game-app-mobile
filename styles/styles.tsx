import { StyleSheet } from "react-native";
import Constants from "expo-constants";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3c3c80",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Constants.statusBarHeight,
    width: "100%",
    height: "100%",
    alignContent: "center",
  },

  tittle: {
    fontSize: 30,
    textAlign: "center",
    margin: 30,
    fontFamily: "system",
    color: "#ffff",
    elevation: 20,
  },

  subtittle: {
    paddingTop: 20,
    fontSize: 20,
    textAlign: "center",
    fontFamily: "system",
    color: "#ffff",
    fontWeight: 700,
  },

  input: {
    flex: 0,
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    marginTop: 50,
    borderColor: "#0000",
    width: 200,
    maxWidth: 200,
    maxHeight: 100,
    elevation: 8,
    fontSize: 20,
  },

  button: {
    backgroundColor: "#4f7cff",
    margin: 40,
    width: 100,
    height: 70,
    borderRadius: 15,
    elevation: 8,
  },
});
