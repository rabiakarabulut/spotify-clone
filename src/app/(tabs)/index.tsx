import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import MiniOynatici from "../../components/minioynatici";

const albums = [
  {
    id: "1",
    title: "Today's Top Hits",
    artist: "Spotify",
    image: "https://picsum.photos/300/300",
  },
  {
    id: "2",
    title: "Rap Caviar",
    artist: "Spotify",
    image: "https://picsum.photos/301/300",
  },
  {
    id: "3",
    title: "Pop Mix",
    artist: "Spotify",
    image: "https://picsum.photos/302/300",
  },
];

const songs = [
  { id: "1", title: "Blinding Lights", artist: "The Weeknd" },
  { id: "2", title: "As It Was", artist: "Harry Styles" },
  { id: "3", title: "Believer", artist: "Imagine Dragons" },
  { id: "4", title: "Starboy", artist: "The Weeknd" },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Good Evening</Text>

      <FlatList
        data={albums}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.artist}>{item.artist}</Text>
          </View>
        )}
        ListFooterComponent={
          <>
            <Text style={styles.sectionTitle}>Popular Songs</Text>

            {songs.map((song) => (
              <View key={song.id} style={styles.songRow}>
                <Text style={styles.songTitle}>{song.title}</Text>
                <Text style={styles.songArtist}>{song.artist}</Text>
              </View>
            ))}

            <MiniOynatici />
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#090909",
    padding: 20,
  },

  header: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
  },

  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },

  artist: {
    color: "gray",
  },

  sectionTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
  },

  songRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },

  songTitle: {
    color: "white",
    fontSize: 16,
  },

  songArtist: {
    color: "#999",
  },
});