import { StyleSheet } from "react-native";

export const colors = {
  background: "#A6E1FA",
  header: "#8ECCF6",
  text: "#E8F8C1",
  secondaryText: "#443742",
};

export const globalStyles = StyleSheet.create({
  headerContainer: {
    flexGrow: 1,
    backgroundColor: colors.header,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  container: {
    backgroundColor: colors.background,
    padding: 20,
    flexGrow: 1,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text,
  },
});
