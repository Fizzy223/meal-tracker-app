import { colors } from "@/styles/globalStyles";
import { Link } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import HomeHeader from "../components/HomeHeader";

export default function Homescreen() {
  return (
    <ScrollView style={styles.homeContainer}>
      <HomeHeader />
      <Link
        href="/meals"
        style={{
          fontSize: 18,
          color: colors.secondaryText,
        }}
      >
        Go to Meals
      </Link>

      <Link
        href="/addMeals"
        style={{
          fontSize: 18,
          color: colors.secondaryText,
        }}
      >
        Go to Add-Meals
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    backgroundColor: colors.background,
  },
});
