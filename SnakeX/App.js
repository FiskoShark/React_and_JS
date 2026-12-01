import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import TabNavigator from "./src/navigation/TabNavigator";

export default function App() {
  const [difficulty, setDifficulty] = useState("medium");
  const [records, setRecords] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [isDarkTheme, setIsDarkTheme] = useState(false);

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
        setIsDarkTheme={setIsDarkTheme}
      />
    </NavigationContainer>
  );
}
