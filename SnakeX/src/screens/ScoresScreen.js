import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const medalColors = [
  ["rgba(255, 215, 100, 0.85)", "rgba(217, 164, 65, 0.20)"], // золото
  ["rgba(237, 241, 245, 0.85)", "rgba(170, 181, 192, 0.20)"], // срібло
  ["rgba(232, 177, 141, 0.85)", "rgba(168, 95, 55, 0.20)"], // бронза
];


export default function ScoresScreen({ records, colors, isDarkTheme }) {
      const sortedRecords = [...records]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      data={sortedRecords}
      ListEmptyComponent={
        <Text style={[styles.emptyText, { color: colors.secondaryText }]}>
          Поки що порожньо
        </Text> }

      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
      <LinearGradient
        colors={index < 3 ? medalColors[index] : [colors.surface, colors.surface]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.scoreCard, { borderColor: colors.border }]} >

        <Text style={[styles.rank, { color: index < 3 ? isDarkTheme ? "#49300A" : "#49300A" : colors.text }]}>
          #{index + 1}
        </Text>

        <View style={styles.scoreInfo}>
          <Text style={[styles.playerName, { color: index < 3 ? isDarkTheme ?"#30251B" : "#30251B" : colors.text }]}>
            {item.name}
          </Text>
          
          <Text style={[styles.scoreDate, { color: index < 3 ? isDarkTheme ? "#51463C" : "#51463C" : colors.secondaryText }]}>
            {item.date}
          </Text>
        </View>

        <Text style={[styles.scoreValue, { color: index < 3 ? isDarkTheme ? "#FFFFFF" : "#30251B" : colors.primary }]}>
          {item.score} очок
        </Text>
      </LinearGradient>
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
    borderWidth: 1,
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
