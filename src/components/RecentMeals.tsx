import { globalStyles } from "@/styles/globalStyles";
import { Text, View } from "react-native";
import MealItem from "./MealItem";

export default function RecentMeals() {
  return (
    <View style={{ marginTop: 30, padding: 30 }}>
      <Text style={globalStyles.title}>Recent Meals</Text>
      <MealItem
        name="Bacon Egg & Cheese"
        calories={540}
        protein={45}
        carbs={50}
        fat={12}
      />

      <MealItem
        name="Mac & Cheese"
        calories={1200}
        protein={60}
        carbs={80}
        fat={20}
      />
    </View>
  );
}
