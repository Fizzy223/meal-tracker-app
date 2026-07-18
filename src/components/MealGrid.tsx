import { StyleSheet, View } from "react-native";
import { Meal } from "../storage/meals";
import MealCard from "./MealCard";

type MealGridProps = {
  meals?: Meal[];
};

export default function MealGrid({ meals = [] }: MealGridProps) {
  const total = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fat: acc.fat + meal.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  return (
    <View style={styles.grid}>
      <MealCard
        label="Calories"
        value={`${total.calories}`}
        goal="2,000"
        color="#ff6b6b"
      />
      <MealCard
        label="Protein"
        value={`${total.protein}g`}
        goal="150g"
        color="#4ecdc4"
      />
      <MealCard
        label="Carbs"
        value={`${total.carbs}g`}
        goal="250g"
        color="#ffd93d"
      />
      <MealCard
        label="Fat"
        value={`${total.fat}g`}
        goal="65g"
        color="#6bcb77"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginHorizontal: 10,
    paddingTop: 20,
  },
});
