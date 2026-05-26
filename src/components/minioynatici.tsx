import { StyleSheet, Text, View } from "react-native";

export default function MiniOynatici() {
  return (
    <View style={styles.container}>
      <Text style={styles.song}>Blinding Lights</Text>
      <Text style={styles.artist}>The Weeknd ▶</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#282828",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  song: {
    color: "white",
    fontWeight: "bold",
  },
  artist: {
    color: "#B3B3B3",
    marginTop: 4,
  },
});