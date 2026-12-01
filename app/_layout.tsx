import { Stack } from 'expo-router';

// Layout raiz: login (index) → agendamento → área de ecopontos
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="agendamento" />
      <Stack.Screen name="ecopontos" />
    </Stack>
  );
}
