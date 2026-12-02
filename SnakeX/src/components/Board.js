import React from "react";
import { View, StyleSheet } from "react-native";
import Cell from "./Cell";

const BOARD_SIZE = 15;

export default function Board({ snake, food, colors }) {
  return (
    <View
      style={[
        styles.board,
        {
          backgroundColor: colors.board,
          borderColor: colors.border,
        },
      ]}
    >
      {Array.from({ length: BOARD_SIZE }).map((_, row) => (
        <View key={row} style={styles.row}>
          {Array.from({ length: BOARD_SIZE }).map((_, col) => {
            const isSnake = snake.some(
              (part) => part.x === col && part.y === row,
            );

            const isFood = food.x === col && food.y === row;

            let type = "empty";

            if (isSnake) {
              type = "snake";
            } else if (isFood) {
              type = "food";
            }

            return <Cell key={col} type={type} colors={colors} />;
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: "100%",
    maxWidth: 420,
    aspectRatio: 1,
    alignSelf: "center",
    borderWidth: 2,
  },
  row: {
    flex: 1,
    flexDirection: "row",
  },
});
