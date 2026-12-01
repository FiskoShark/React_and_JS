import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Switch,
} from "react-native";

export default function SettingsScreen({
  difficulty,
  setDifficulty,
  playerName,
  setPlayerName,
  isDarkTheme,
  setIsDarkTheme,
}) {
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkTheme ? "#17231D" : "#F0F4F8" },
      ]}
    >
      <Text
        style={[styles.title, { color: isDarkTheme ? "#8ED6A8" : "#2E8B57" }]}
      >
        ⚙️ Налаштування
      </Text>
      <View style={styles.themeContainer}>
        <Text style={styles.themeLabel}>
          {isDarkTheme ? "🌙 Dark" : "☀️ Light"}
        </Text>

        <Switch
          value={isDarkTheme}
          onValueChange={setIsDarkTheme}
          trackColor={{ false: "#C8D2CC", true: "#2E8B57" }}
          thumbColor="#FFFFFF"
        />
      </View>
      <Text style={styles.subtitle}>Ім'я гравця:</Text>

      <TextInput
        style={[
          styles.nameInput,
          {
            backgroundColor: isDarkTheme ? "#26382D" : "#FFFFFF",
            color: isDarkTheme ? "#FFFFFF" : "#222222",
            borderColor: isDarkTheme ? "#8ED6A8" : "#2E8B57",
          },
        ]}
        value={playerName}
        onChangeText={setPlayerName}
        placeholder="Введи своє ім'я"
        maxLength={20}
      />

      <Text
        style={[
          styles.subtitle,
          { color: isDarkTheme ? "#D5E5DA" : "#555555" },
        ]}
      >
        Ім'я гравця:
      </Text>

      <View style={styles.difficultyContainer}>
        <Pressable
          style={[
            styles.difficultyButton,
            difficulty === "easy" && styles.selectedButton,
          ]}
          onPress={() => setDifficulty("easy")}
        >
          <Text style={styles.buttonText}>🟢 Легка</Text>
        </Pressable>

        <Pressable
          style={[
            styles.difficultyButton,
            difficulty === "medium" && styles.selectedButton,
          ]}
          onPress={() => setDifficulty("medium")}
        >
          <Text style={styles.buttonText}>🟡 Середня</Text>
        </Pressable>

        <Pressable
          style={[
            styles.difficultyButton,
            difficulty === "hard" && styles.selectedButton,
          ]}
          onPress={() => setDifficulty("hard")}
        >
          <Text style={styles.buttonText}>🔴 Складна</Text>
        </Pressable>
      </View>

      <Text style={styles.currentDifficulty}>
        Обрана складність:{" "}
        {difficulty === "easy"
          ? "Легка"
          : difficulty === "medium"
            ? "Середня"
            : "Складна"}
      </Text>
    </View>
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

  difficultyContainer: {
    marginTop: 20,
    width: "80%",
    gap: 12,
  },
  difficultyButton: {
    backgroundColor: "#DCE5E0",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedButton: {
    backgroundColor: "#C5E8D2",
    borderColor: "#2E8B57",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#244B38",
  },
  currentDifficulty: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E8B57",
  },
  nameInput: {
    width: "100%",
    maxWidth: 300,
    borderWidth: 1,
    borderColor: "#2E8B57",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
  },

  themeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#DCE5E0",
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 8,
    width: 180,
    marginTop: 15,
    marginBottom: 10,
  },

  themeLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#244B38",
  },
});
