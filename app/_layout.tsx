import { Stack } from "expo-router";
import { ExpenseProvider } from "../context/ExpenseContext";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <ExpenseProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </ExpenseProvider>
  );
}
