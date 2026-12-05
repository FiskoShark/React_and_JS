import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Cell from "./Cell";

const BOARD_SIZE = 15;

const SCREEN_WIDTH = Dimensions.get("window").width;
const BOARD_WIDTH = Math.min(SCREEN_WIDTH - 32, 420);
const CELL_SIZE = BOARD_WIDTH / BOARD_SIZE;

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
    width: BOARD_WIDTH,
    height: BOARD_WIDTH,
    alignSelf: "center",
    borderWidth: 2,
  },
  row: {
    height: CELL_SIZE,
    flexDirection: "row",
  },
});
