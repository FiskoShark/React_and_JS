import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

import Board from "../components/Board";
import { generateFood, moveSnake } from "../utils/gameLogic";

export default function GameScreen({
  difficulty,
  setRecords,
  playerName,
  colors,
}) {
  const [snake, setSnake] = useState([
    { x: 7, y: 7 },
    { x: 6, y: 7 },
    { x: 5, y: 7 },
  ]);

  const speedByDifficulty = {
    easy: 400,
    medium: 250,
    hard: 130,
  };

  const speed = speedByDifficulty[difficulty] || 250;

  const [speedBonus, setSpeedBonus] = useState(0);

  const currentSpeed = Math.max(80, speed - speedBonus);

  const [food, setFood] = useState({ x: 10, y: 7 });
  const foodRef = useRef(food);
  const [score, setScore] = useState(0);
  const direction = useRef({ x: 1, y: 0 });

  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const recordSaved = useRef(false);

  const changeDirection = (newDirection) => {
    const isOpposite =
      newDirection.x + direction.current.x === 0 &&
      newDirection.y + direction.current.y === 0;

    if (isOpposite) {
      return;
    }
    direction.current = newDirection;
  };

  const restartGame = () => {
    const initialSnake = [
      { x: 7, y: 7 },
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ];

    setSnake(initialSnake);
    setScore(0);
    setSpeedBonus(0);
    setGameOver(false);
    setIsPaused(false);
    recordSaved.current = false;

    direction.current = { x: 1, y: 0 };

    const newFood = generateFood(initialSnake);
    foodRef.current = newFood;
    setFood(newFood);
  };





  useEffect(() => {
    if (gameOver && !recordSaved.current) {
      recordSaved.current = true;

      setRecords((currentRecords) => [
        ...currentRecords,
        {
          id: Date.now().toString(),
          name: playerName.trim() || "Гравець",
          score: score,
          date: new Date().toLocaleDateString("uk-UA"),
        },
      ]);
    }
  }, [gameOver]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (gameOver || isPaused) return;
      setSnake((currentSnake) => {
        const result = moveSnake(
          currentSnake,
          direction.current,
          foodRef.current,
          false, // тимчасово тестовий режим
        );

        if (result.gameOver) {
          setGameOver(true);
          return currentSnake;
        }

        if (result.ateFood) {
          setScore((currentScore) => currentScore + 10);
          setSpeedBonus((currentBonus) => currentBonus + 10);

          const newFood = generateFood(result.snake);

          if (newFood) {
            foodRef.current = newFood;
            setFood(newFood);
          }
        }

        return result.snake;
      });
    }, currentSpeed);

    return () => clearInterval(interval);
  }, [gameOver, isPaused, currentSpeed]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}> SnakeX🐍</Text>
      <Text style={[styles.score, { color: colors.text }]}>
        Рахунок: {score}
      </Text>

      <Board snake={snake} food={food} colors={colors} />
      {/* prettier-ignore */}
      <View style={styles.controls}>

        <Pressable style={[
          styles.button, { backgroundColor: colors.primary }, ]}        
          onPressIn={() => changeDirection({ x: 0, y: -1 })} >
          <Text style={[styles.buttonText, { color: colors.surface }]}>
          ⬆️</Text>
        </Pressable>

        <View style={styles.middleRow}>
          <Pressable style={[
            styles.button, { backgroundColor: colors.primary }, ]} 
            onPressIn={() => changeDirection({ x: -1, y: 0 })} >
            <Text style={[styles.buttonText, { color: colors.surface }]}>
            ⬅️</Text>
          </Pressable>

          <Pressable style={[
            styles.button, { backgroundColor: colors.primary }, ]} 
            onPressIn={() => changeDirection({ x: 0, y: 1 })} >
            <Text style={[styles.buttonText, { color: colors.surface }]}>
            ⬇️</Text>
          </Pressable>

          <Pressable style={[
            styles.button, { backgroundColor: colors.primary }, ]} 
            onPressIn={() => changeDirection({ x: 1, y: 0 })} >
            <Text style={[styles.buttonText, { color: colors.surface }]}>
            ➡️</Text>
          </Pressable>
        </View>

        <View style={styles.gameButtons}>
          <Pressable style={[
            styles.actionButton,
            { backgroundColor: colors.surface, borderColor: colors.border, }, ]} 
            onPress={() => setIsPaused(!isPaused)} >

            <Text style={styles.actionButtonText}>
              {isPaused ? "▶️ Продовжити" : "⏸️ Пауза"}
            </Text>
          </Pressable>

          <Pressable style={[
            styles.actionButton,
            { backgroundColor: colors.surface, borderColor: colors.border, }, ]} 
            onPress={restartGame}>
            <Text style={styles.actionButtonText}>🔄 Перезапустити</Text>
          </Pressable>
        </View>
      </View>

      {gameOver && (
        <View style={styles.gameOverOverlay}>
        <View style={[styles.gameOverBox, { backgroundColor: colors.surface }]}>
          <Text style={[styles.gameOverTitle, { color: colors.text }]}>Гру завершено! 🐍</Text>
          <Text style={[styles.finalScore, { color: colors.secondaryText }]}>Твій рахунок: {score}</Text>

            <Pressable style={[styles.restartButton, { backgroundColor: colors.primary }]} onPress={restartGame}>
                <Text style={[styles.restartButtonText, { color: colors.surface }]}>Грати знову</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },
  score: {
    fontSize: 18,
    marginBottom: 16,
  },
  controls: {
    alignItems: "center",
    marginTop: 20,
    gap: 8,
  },
  middleRow: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    width: 60,
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 24,
  },
  gameOverOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  gameOverBox: {
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    width: "85%",
  },
  gameOverTitle: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 15,
  },
  finalScore: {
    fontSize: 20,
    marginBottom: 25,
  },
  restartButton: {
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  restartButtonText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  gameButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
  },
  actionButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "bold",
  },



});
