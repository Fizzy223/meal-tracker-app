import { colors } from "@/styles/globalStyles";
import { Link } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import HomeHeader from "../components/HomeHeader";

export default function Homescreen() {
  return (
    <ScrollView>
      <HomeHeader />
      <Link href="/meals" style={{ fontSize: 18, color: "#007bff" }}>
        Go to Meals
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    backgroundColor: colors.background,
  },
});
