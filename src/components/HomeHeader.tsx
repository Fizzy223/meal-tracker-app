import { colors, globalStyles } from "@/src/styles/globalStyles";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const HomeHeader = () => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <View style={globalStyles.headerContainer}>
      <Text style={globalStyles.title}>Bubble</Text>
      <Text style={styles.dateText}>{currentDate}</Text>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  dateText: {
    fontSize: 12,
    opacity: 0.5,
    color: colors.secondaryText,
    marginLeft: 12,
    paddingBottom: 10,
  },
});
