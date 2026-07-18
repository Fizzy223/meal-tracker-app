import MealItem from "@/src/components/MealItem";
import { clearAllMeals, getMeals, Meal } from "@/src/storage/meals";
import { colors } from "@/src/styles/globalStyles";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function MealsScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  const handleClearAll = async () => {
    await clearAllMeals();
    loadMeals();
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  return (
    <ScrollView style={styles.mealsContainer}>
      <Text style={styles.mealsTitle}>All Meals</Text>
      <TouchableOpacity onPress={handleClearAll}>
        <Text style={styles.clearButton}>Clear All</Text>
      </TouchableOpacity>
      <View style={{ marginTop: 30 }}>
        {meals.length === 0 ? (
          <Text style={styles.mealsEmpty}>No meals logged in yet.</Text>
        ) : (
          meals.map((meal) => (
            <MealItem
              key={meal.id}
              id={meal.id}
              name={meal.name}
              calories={meal.calories}
              protein={meal.protein}
              carbs={meal.carbs}
              fat={meal.fat}
              onDelete={loadMeals}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mealsContainer: {
    backgroundColor: colors.background,
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  mealsTitle: {
    fontSize: 25,
    fontWeight: "bold",
    padding: 20,
    color: colors.text,
  },
  clearButton: {
    color: "red",
    fontSize: 16,
    margin: "auto",
  },
  mealsEmpty: {
    fontSize: 20,
    fontWeight: "bold",
    margin: "auto",
    color: colors.text,
  },
});
