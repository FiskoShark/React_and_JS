import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

export default function ScoresScreen({ records }) {
  const sortedRecords = [...records]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <FlatList
      data={sortedRecords}
      ListEmptyComponent={
        <Text style={styles.emptyText}>Поки що порожньо</Text>
      }
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <View style={styles.scoreCard}>
          <Text style={styles.rank}>#{index + 1}</Text>

          <View style={styles.scoreInfo}>
            <Text style={styles.playerName}>{item.name}</Text>
            <Text style={styles.scoreDate}>{item.date}</Text>
          </View>

          <Text style={styles.scoreValue}>{item.score} очок</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F4F8",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E8B57",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10,
    color: "#555",
  },

  scoreCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginVertical: 6,
    borderRadius: 12,
    width: "90%",
    alignSelf: "center",
    elevation: 2,
  },
  rank: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E8B57",
    marginRight: 15,
  },
  scoreInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  scoreDate: {
    fontSize: 12,
    color: "#888888",
    marginTop: 4,
  },
  scoreValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E8B57",
  },
  emptyText: {
    fontSize: 18,
    color: "#888888",
    textAlign: "center",
    marginTop: 30,
  },
});
