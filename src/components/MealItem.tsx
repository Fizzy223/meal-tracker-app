import { colors } from "@/styles/globalStyles";
import { StyleSheet, Text, View } from "react-native";

type MealItemProps = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export default function MealItem({
  name,
  calories,
  protein,
  carbs,
  fat,
}: MealItemProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.macros}>
        {calories} cal * {protein}g P * {carbs}g C * {fat}g F
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.text,
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.secondaryText,
  },
  macros: {
    fontSize: 13,
    color: colors.secondaryText,
    marginTop: 4,
    opacity: 0.7,
  },
});
