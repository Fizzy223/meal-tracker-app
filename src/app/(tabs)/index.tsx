import HomeHeader from "@/src/components/HomeHeader";
import MealGrid from "@/src/components/MealGrid";
import RecentMeals from "@/src/components/RecentMeals";
import { colors } from "@/styles/globalStyles";
import { ScrollView, StyleSheet } from "react-native";

export default function Homescreen() {
  return (
    <ScrollView style={styles.homeContainer}>
      <HomeHeader />
      <MealGrid />
      <RecentMeals />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    backgroundColor: colors.background,
  },
});
