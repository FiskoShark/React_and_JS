import { StyleSheet, Text, View, TextInput, Pressable } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PetScreen() {
  const [petName, setPetName] = useState("");
  const [petFood, setPetFood] = useState(0);
  const [petColor, setPetColor] = useState("#263238");

  const saveName = async () => {
    await AsyncStorage.setItem("pet_name", petName);
  };

  const deleteName = async () => {
    await AsyncStorage.removeItem("pet_name");
    setPetName("");
  };
  const feedPet = async () => {
    if (petFood < 10) {
      const newFood = petFood + 1;

      setPetFood(newFood);
      await saveFood(newFood);
    }
  };

  const saveFood = async (newFood) => {
    await AsyncStorage.setItem("pet_food", String(newFood));
  };

  const resetFood = async () => {
    await AsyncStorage.removeItem("pet_food");
    setPetFood(0);
  };

  const saveColor = async (color) => {
    await AsyncStorage.setItem("pet_color", color);
  };

  useEffect(() => {
    const loadData = async () => {
      const savedName = await AsyncStorage.getItem("pet_name");
      const savedFood = await AsyncStorage.getItem("pet_food");

      if (savedName !== null) {
        setPetName(savedName);
      }

      if (savedFood !== null) {
        setPetFood(Number(savedFood));
      }

      const savedColor = await AsyncStorage.getItem("pet_color");
      if (savedColor !== null) {
        setPetColor(savedColor);
      }
    };

    loadData();
  }, []);

  const petMood = petFood <= 2 ? "😿" : petFood <= 5 ? "😺" : "😻";

  return (
    <View style={[styles.container, { backgroundColor: petColor }]}>
      <Text style={{ fontSize: 50 }}>{petMood}</Text>
      <Text>Мій улюбленець</Text>
      <TextInput
        placeholder="Введіть ім'я вашого улюбленця"
        value={petName}
        onChangeText={setPetName}
      />
      <Pressable
        style={[styles.button, { backgroundColor: "blue" }]}
        onPress={saveName}
      >
        <Text style={{ color: "white" }}>Дати ім'я</Text>
      </Pressable>

      <Text>
        {petName
          ? `Мого улюбленця звати ${petName}`
          : "У мене ще немає імені 😿"}
      </Text>

      <Pressable
        style={[styles.button, { backgroundColor: "red" }]}
        onPress={deleteName}
      >
        <Text style={{ color: "white" }}>Витерти гумкою</Text>
      </Pressable>

      <Text>Ситість: {petFood}</Text>

      {/* Кнопка годування */}
      <Pressable
        style={[styles.button, { backgroundColor: "green" }]}
        onPress={feedPet}
      >
        <Text selectable={false} style={{ color: "white" }}>
          🍖 Погодувати
        </Text>
      </Pressable>

      {/* Кнопка скидання */}
      <Pressable
        style={[styles.button, { backgroundColor: "red" }]}
        onPress={resetFood}
      >
        <Text selectable={false} style={{ color: "white" }}>
          Почати з нуля
        </Text>
      </Pressable>

      <Text style={{ color: "white" }}>Колір будиночка:</Text>

      <Pressable
        onPress={() => {
          setPetColor("#FDE68A");
          saveColor("#FDE68A");
        }}
      >
        <Text>🟡 Жовтий</Text>
      </Pressable>

      <Pressable
        onPress={() => {
          setPetColor("#93C5FD");
          saveColor("#93C5FD");
        }}
      >
        <Text>🔵 Блакитний</Text>
      </Pressable>

      <Pressable
        onPress={() => {
          setPetColor("#F9A8D4");
          saveColor("#F9A8D4");
        }}
      >
        <Text>🩷 Рожевий</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    padding: 12,
    borderRadius: 8,
    marginVertical: 5,
    minWidth: 150,
    alignItems: "center",
  },
});
