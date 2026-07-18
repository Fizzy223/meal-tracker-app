import { Meal } from "@/src/storage/meals";
import { globalStyles } from "@/src/styles/globalStyles";
import { Text, View } from "react-native";
import MealItem from "./MealItem";

type RecentMealsProps = {
  meals?: Meal[];
  onDelete: () => void;
};

export default function RecentMeals({
  meals = [],
  onDelete,
}: RecentMealsProps) {
  return (
    <View style={{ marginTop: 10, padding: 25 }}>
      <Text style={globalStyles.title}>Recent Meals</Text>
      {meals.length === 0 ? (
        <Text>No meals logged yet.</Text>
      ) : (
        meals
          .slice(0, 5)
          .map((meal) => (
            <MealItem
              key={meal.id}
              id={meal.id}
              name={meal.name}
              calories={meal.calories}
              protein={meal.protein}
              carbs={meal.carbs}
              fat={meal.fat}
              onDelete={onDelete}
            />
          ))
      )}
    </View>
  );
}
