import { colors } from "@/styles/globalStyles";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function MealsScreen() {
  return (
    <ScrollView style={styles.mealsContainer}>
      <Text style={styles.mealsTitle}>All Meals</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mealsContainer: {
    backgroundColor: colors.background,
  },
  mealsTitle: {
    fontSize: 25,
    fontWeight: "bold",
    padding: 20,
    color: colors.text,
  },
});
