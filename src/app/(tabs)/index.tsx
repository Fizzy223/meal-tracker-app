import HomeHeader from "@/src/components/HomeHeader";
import MealGrid from "@/src/components/MealGrid";
import RecentMeals from "@/src/components/RecentMeals";
import ReminderToggle from "@/src/components/ReminderToggle";
import ShareButton from "@/src/components/ShareButton";
import { getMeals, Meal } from "@/src/storage/meals";
import { colors } from "@/src/styles/globalStyles";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Platform, ScrollView, StyleSheet } from "react-native";

export default function Homescreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  return (
    <ScrollView style={styles.homeContainer}>
      <HomeHeader />
      <MealGrid meals={meals} />
      {Platform.OS === "android" && <ReminderToggle />}
      <RecentMeals meals={meals} onDelete={loadMeals} />
      <ShareButton meals={meals} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    backgroundColor: colors.background,
  },
});
