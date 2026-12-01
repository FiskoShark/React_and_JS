
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Cell({ type }) {
  return (
    <View style={[
      styles.cell,
      type === 'snake' && styles.snake,
      type === 'food' && styles.food,
    ]}>
      {type === 'food' && (
        <Text style={styles.emoji}>🍎</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: '#E5EAE7',
    borderWidth: 0.5,
    borderColor: '#C8D2CC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  snake: {
    backgroundColor: '#2E8B57',
  },
  food: {
    backgroundColor: '#FFE8E8',
  },
  emoji: {
    fontSize: 18,
  },
});
