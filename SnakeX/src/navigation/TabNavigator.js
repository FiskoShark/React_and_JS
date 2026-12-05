import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import GameScreen from "../screens/GameScreen";
import ScoresScreen from "../screens/ScoresScreen";
import SettingsScreen from "../screens/SettingsScreen";


const Tab = createBottomTabNavigator();

export default function TabNavigator({
  difficulty,
  setDifficulty,
  records,
  setRecords,
  playerName,
  setPlayerName,
  isDarkTheme,
  setIsDarkTheme,
  colors,
}) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          color: colors.text,
        },

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondaryText,

        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },

        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === "Game") {
            iconName = focused ? "game-controller" : "game-controller-outline";
          } else if (route.name === "Scores") {
            iconName = focused ? "trophy" : "trophy-outline";
          } else if (route.name === "Settings") {
            iconName = focused ? "settings" : "settings-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Game" options={{ title: "Гра", tabBarLabel: "Гра" }}>
        {() => (
          <GameScreen
            difficulty={difficulty}
            setRecords={setRecords}
            playerName={playerName}
            isDarkTheme={isDarkTheme}
            colors={colors}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Scores"
        options={{ title: "Рекорди", tabBarLabel: "Рекорди" }} >
        {() => <ScoresScreen records={records}  colors={colors}   isDarkTheme={isDarkTheme}/>}
      </Tab.Screen>

      <Tab.Screen
        name="Settings"
        options={{ title: "Налаштування", tabBarLabel: "Налаштування" }}
      >
        {() => (
          <SettingsScreen
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            playerName={playerName}
            setPlayerName={setPlayerName}
            isDarkTheme={isDarkTheme}
            setIsDarkTheme={setIsDarkTheme}
            colors={colors}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
