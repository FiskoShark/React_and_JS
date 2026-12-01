import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      
      {/* 1. заголовок */}
      <Text style={styles.title}>Вітаю, Олексію!</Text>

      {/* 2. кнопка */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Почати</Text>
      </TouchableOpacity>

      {/* 3. картинка (поки що заглушка з емодзі) */}
      <View style={styles.imageContainer}>
        <Text style={{ fontSize: 100 }}>🥑🫙</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7EFE6',
    alignItems: 'center',
    paddingTop: 100,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#8B6A4F',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 50,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  imageContainer: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  }
});