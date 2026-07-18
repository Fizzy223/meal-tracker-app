import { StyleSheet, View } from "react-native";
import MealCard from "./MealCard";

export default function MealGrid() {
  return (
    <View style={styles.grid}>
      <MealCard label="Calories" value="0" goal="2,000" color="#ff6b6b" />
      <MealCard label="Protein" value="0" goal="150g" color="#4ecdc4" />
      <MealCard label="Carbs" value="0" goal="250g" color="#ffd93d" />
      <MealCard label="Fat" value="0" goal="65g" color="#6bcb77" />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingLeft: 30,
    paddingTop: 20,
  },
});
