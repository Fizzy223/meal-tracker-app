import { addMeal } from "@/src/storage/meals";
import { colors, globalStyles } from "@/src/styles/globalStyles";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const AddMealScreen = () => {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  const handleAddMeal = async () => {
    if (!name || !calories) {
      Alert.alert("Error", "Please enter a meal name and calories.");
      return;
    }

    await addMeal({
      name,
      calories: Number(calories),
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
    });

    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    Alert.alert("Success", "New Meal Added");

    router.push("/");
  };

  return (
    <View style={globalStyles.container}>
      <Text>AddMealScreen</Text>

      <TextInput
        style={styles.input}
        placeholder="Add Meal"
        placeholderTextColor={colors.secondaryText}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Calories"
        placeholderTextColor={colors.secondaryText}
        value={calories}
        onChangeText={setCalories}
      />

      <View style={styles.row}>
        <TextInput
          style={(styles.input, styles.rowInput)}
          placeholder="Protein (g)"
          placeholderTextColor={colors.secondaryText}
          keyboardType="numeric"
          value={protein}
          onChangeText={setProtein}
        />
        <TextInput
          style={(styles.input, styles.rowInput)}
          placeholder="Carbs (g)"
          placeholderTextColor={colors.secondaryText}
          keyboardType="numeric"
          value={carbs}
          onChangeText={setCarbs}
        />
        <TextInput
          style={(styles.input, styles.rowInput)}
          placeholder="Fat (g)"
          placeholderTextColor={colors.secondaryText}
          keyboardType="numeric"
          value={fat}
          onChangeText={setFat}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleAddMeal}>
        <Text style={styles.buttonText}>Add Meal</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddMealScreen;

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.text,
    color: colors.secondaryText,
    padding: 16,
    borderRadius: 20,
    fontSize: 16,
    marginTop: 16,
    width: "100%",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  rowInput: {
    flex: 1,
    backgroundColor: colors.text,
    padding: 20,
    marginTop: 20,
    borderRadius: 20,
  },
  button: {
    backgroundColor: colors.text,
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: {
    color: colors.secondaryText,
    fontSize: 16,
    fontWeight: "bold",
  },
});
