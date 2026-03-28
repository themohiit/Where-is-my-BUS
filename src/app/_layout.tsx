import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="home" options={{ headerShown: false }} />
      <Stack.Screen name="find-buses" options={{ headerShown: false }} />
      <Stack.Screen name="bus-detail" options={{ headerShown: false }} />
    </Stack>
  );
}