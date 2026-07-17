import { colors } from "@/styles/globalStyles";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="meals" options={{ title: "Meals" }} />
      <Stack.Screen name="add-meals" options={{ title: "add-meals" }} />
    </Stack>
  );
}
