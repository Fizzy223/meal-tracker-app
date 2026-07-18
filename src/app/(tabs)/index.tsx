import HomeHeader from "@/src/components/HomeHeader";
import { colors } from "@/styles/globalStyles";
import { Link } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";

export default function Homescreen() {
  return (
    <ScrollView style={styles.homeContainer}>
      <HomeHeader />
      <Link
        href="/add-meal"
        style={{
          fontSize: 18,
          color: colors.secondaryText,
        }}
      >
        Go to Add Meal
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    backgroundColor: colors.background,
  },
});
