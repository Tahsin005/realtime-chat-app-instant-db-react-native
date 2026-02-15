import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { theme } from "../theme";

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.text,
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 18,
          },
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Aura Chat" }} />
        <Stack.Screen name="[channel]" options={{ title: "Channel" }} />
      </Stack>
    </KeyboardProvider>
  );
}
