import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Cell({ type, colors }) {
  return (
    <View
      style={[
        styles.cell,
        {
          backgroundColor:
            type === "snake"
              ? colors.snake
              : type === "food"
                ? colors.food
                : colors.cell,
          borderColor: colors.border,
        },
      ]}
    >
      {type === "food" && <Text style={styles.emoji}>🍎</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    aspectRatio: 1,
    borderWidth: 0.5,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: {
    fontSize: 18,
  },
});


