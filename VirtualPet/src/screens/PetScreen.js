import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PetScreen() {
  const [petName, setPetName] = useState("");
  const [petFood, setPetFood] = useState(0);
  const [petColor, setPetColor] = useState("#263238");
  const [visits, setVisits] = useState(0);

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

  const resetAll = async () => {
    await AsyncStorage.multiRemove([
      "pet_name",
      "pet_food",
      "pet_color",
      "visits",
    ]);

    setPetName("");
    setPetFood(0);
    setPetColor("#263238");
    setVisits(0);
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

      const savedVisits = await AsyncStorage.getItem("visits");
      const newVisits = (Number(savedVisits) || 0) + 1;

      setVisits(newVisits);
      await AsyncStorage.setItem("visits", String(newVisits));
    };

    loadData();
  }, []);

  const petMood = petFood <= 2 ? "😿" : petFood <= 5 ? "😺" : "😻";

  return (
    <ScrollView
      style={{ backgroundColor: petColor }}
      contentContainerStyle={styles.container}
    >
      <View style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>VirtualPet</Text>
            <Text style={styles.title}>Мій улюбленець</Text>
          </View>
          <View style={styles.visitsBadge}>
            <Text style={styles.visitsLabel}>Візити</Text>
            <Text style={styles.visitsValue}>{visits}</Text>
          </View>
        </View>

        <View style={styles.petCard}>
          <View style={styles.petEmojiWrap}>
            <Text style={styles.petEmoji}>{petMood}</Text>
          </View>
          <Text style={styles.petName}>
            {petName ? petName : "Мій друг"}
          </Text>
          <Text style={styles.petStatus}>
            {petFood === 10
              ? "Я наївся! 🙀"
              : petFood <= 2
                ? "Я дуже голодний!"
                : petFood <= 5
                  ? "Я вже трохи ситий."
                  : "Я майже наївся!"}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{"Ім'я улюбленця"}</Text>
          <TextInput
            style={styles.input}
            placeholder="Введіть ім'я вашого улюбленця"
            placeholderTextColor="#91A7B1"
            value={petName}
            onChangeText={setPetName}
          />

          <View style={styles.nameActions}>
            <Pressable
              style={[styles.button, styles.primaryButton, styles.nameButton]}
              onPress={saveName}
            >
              <Text selectable={false} style={styles.primaryButtonText}>
                {"Дати ім'я"}
              </Text>
            </Pressable>

            <Pressable
              style={[styles.button, styles.eraseButton, styles.nameButton]}
              onPress={deleteName}
            >
              <Text selectable={false} style={styles.buttonText}>
                Витерти гумкою
              </Text>
            </Pressable>
          </View>

          <Text style={styles.nameStatus}>
            {petName
              ? `Мого улюбленця звати ${petName}`
              : "У мене ще немає імені 😿"}
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ситість</Text>
            <Text style={styles.foodValue}>{petFood}/10</Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${petFood * 10}%` },
              ]}
            />
          </View>

          <Text style={styles.foodStatus}>
            {petFood === 10
              ? "Я наївся! 🙀"
              : petFood <= 2
                ? "Я дуже голодний!"
                : petFood <= 5
                  ? "Я вже трохи ситий."
                  : "Я майже наївся!"}
          </Text>

          <View style={styles.foodActions}>
            <Pressable
              style={[styles.button, styles.feedButton, styles.foodButton]}
              onPress={feedPet}
            >
              <Text selectable={false} style={styles.primaryButtonText}>
                🍖 Погодувати
              </Text>
            </Pressable>

            <Pressable
              style={[styles.button, styles.secondaryButton, styles.foodButton]}
              onPress={resetFood}
            >
              <Text selectable={false} style={styles.buttonText}>
                Почати з нуля
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Колір будиночка</Text>

          <View style={styles.colorOptions}>
            <Pressable
              style={[
                styles.colorOption,
                petColor === "#BFA86A" && styles.colorOptionSelected,
              ]}
              onPress={() => {
                setPetColor("#BFA86A");
                saveColor("#BFA86A");
              }}
            >
              <View style={[styles.colorDot, { backgroundColor: "#BFA86A" }]} />
              <Text
                style={[
                  styles.colorLabel,
                  petColor === "#BFA86A" && styles.colorLabelSelected,
                ]}
              >
                Жовтий
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.colorOption,
                petColor === "#668DAA" && styles.colorOptionSelected,
              ]}
              onPress={() => {
                setPetColor("#668DAA");
                saveColor("#668DAA");
              }}
            >
              <View style={[styles.colorDot, { backgroundColor: "#668DAA" }]} />
              <Text
                style={[
                  styles.colorLabel,
                  petColor === "#93C5FD" && styles.colorLabelSelected,
                ]}
              >
                Блакитний
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.colorOption,
                petColor === "#AD718F" && styles.colorOptionSelected,
              ]}
              onPress={() => {
                setPetColor("#AD718F");
                saveColor("#AD718F");
              }}
            >
              <View style={[styles.colorDot, { backgroundColor: "#AD718F" }]} />
              <Text
                style={[
                  styles.colorLabel,
                  petColor === "#AD718F" && styles.colorLabelSelected,
                ]}
              >
                Рожевий
              </Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          style={[styles.button, styles.resetAllButton]}
          onPress={resetAll}
        >
          <Text selectable={false} style={styles.resetAllText}>
            Скинути все
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  page: {
    width: "100%",
    maxWidth: 520,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  eyebrow: {
    color: "#AFC2CB",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 3,
    textTransform: "uppercase",
  },
  title: {
    color: "#F1F5F9",
    fontSize: 28,
    fontWeight: "800",
  },
  visitsBadge: {
    minWidth: 70,
    alignItems: "center",
    backgroundColor: "#263B45",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#38515D",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  visitsLabel: {
    color: "#AFC2CB",
    fontSize: 11,
  },
  visitsValue: {
    color: "#F1F5F9",
    fontSize: 18,
    fontWeight: "800",
  },
  petCard: {
    alignItems: "center",
    backgroundColor: "#263B45",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#38515D",
    marginBottom: 12,
    paddingHorizontal: 18,
    paddingVertical: 22,
  },
  petEmojiWrap: {
    width: 118,
    height: 118,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 59,
    backgroundColor: "#1C3039",
    borderWidth: 1,
    borderColor: "#3C5965",
    marginBottom: 10,
  },
  petEmoji: {
    fontSize: 72,
  },
  petName: {
    color: "#F1F5F9",
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  petStatus: {
    color: "#AFC2CB",
    fontSize: 14,
    marginTop: 4,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#263B45",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#38515D",
    marginBottom: 12,
    padding: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    color: "#F1F5F9",
    fontSize: 17,
    fontWeight: "800",
  },
  input: {
    width: "100%",
    minHeight: 48,
    backgroundColor: "#1C3039",
    borderWidth: 1,
    borderColor: "#45616D",
    borderRadius: 12,
    color: "#F1F5F9",
    marginTop: 12,
    paddingHorizontal: 14,
  },
  nameActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  button: {
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  nameButton: {
    flexGrow: 1,
    flexBasis: 150,
  },
  primaryButton: {
    backgroundColor: "#3984B8",
  },
  feedButton: {
    backgroundColor: "#26966A",
  },
  eraseButton: {
    backgroundColor: "#A84D58",
  },
  secondaryButton: {
    backgroundColor: "#334D58",
    borderWidth: 1,
    borderColor: "#55717D",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  buttonText: {
    color: "#F1F5F9",
    fontSize: 14,
    fontWeight: "800",
  },
  nameStatus: {
    color: "#AFC2CB",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 10,
  },
  foodValue: {
    color: "#F1F5F9",
    backgroundColor: "#1C3039",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: "800",
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  progressTrack: {
    width: "100%",
    height: 12,
    overflow: "hidden",
    backgroundColor: "#17252C",
    borderRadius: 6,
    marginTop: 14,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#26966A",
    borderRadius: 6,
  },
  foodStatus: {
    color: "#AFC2CB",
    fontSize: 14,
    marginTop: 9,
  },
  foodActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  foodButton: {
    flexGrow: 1,
    flexBasis: 150,
  },
  colorOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  colorOption: {
    minHeight: 48,
    flexGrow: 1,
    flexBasis: 118,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1C3039",
    borderWidth: 1,
    borderColor: "#45616D",
    borderRadius: 12,
    paddingHorizontal: 10,
  },
  colorOptionSelected: {
    borderColor: "#F1F5F9",
    borderWidth: 2,
  },
  colorDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 7,
  },
  colorLabel: {
    color: "#AFC2CB",
    fontSize: 13,
    fontWeight: "700",
  },
  colorLabelSelected: {
    color: "#F1F5F9",
  },
  resetAllButton: {
    width: "100%",
    backgroundColor: "#A84D58",
    borderWidth: 1,
    borderColor: "#C26A74",
    marginTop: 2,
  },
  resetAllText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
