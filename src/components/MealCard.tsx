import { colors } from "@/src/styles/globalStyles";
import { StyleSheet, Text, View } from "react-native";

type MealCardProps = {
  label: string;
  value: string;
  goal: string;
  color: string;
};

export default function MealCard({ label, value, goal, color }: MealCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.goal}>/ {goal}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.text,
    borderRadius: 12,
    padding: 16,
    width: "47%",
    borderLeftWidth: 4,
  },
  label: {
    fontSize: 14,
    color: colors.secondaryText,
  },
  value: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginTop: 4,
  },
  goal: {
    fontSize: 14,
    color: colors.secondaryText,
    marginTop: 2,
  },
});
