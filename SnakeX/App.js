import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import TabNavigator from "./src/navigation/TabNavigator";
import { themes } from "./src/theme/colors";

export default function App() {
  const [difficulty, setDifficulty] = useState("medium");
  const [records, setRecords] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const colors = isDarkTheme ? themes.dark : themes.light;

  return (
    <NavigationContainer>
      <TabNavigator
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        records={records}
        setRecords={setRecords}
        playerName={playerName}
        setPlayerName={setPlayerName}
        isDarkTheme={isDarkTheme}
        colors={colors}
        setIsDarkTheme={setIsDarkTheme}
      />
    </NavigationContainer>
  );
}