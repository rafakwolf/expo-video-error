import { StatusBar } from "expo-status-bar";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

// https://youtu.be/xaeT1JFtvEg

export default function App() {
  const player = useVideoPlayer(
    { uri: "https://youtube.com/xaeT1JFtvEg" },
    (player) => {
      player.loop = true;
      player.timeUpdateEventInterval = 1;
    }
  );

  useEffect(() => {
    player.play();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>

      <VideoView player={player} />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
