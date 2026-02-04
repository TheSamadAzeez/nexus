import '../global.css';
import { Stack } from 'expo-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="product/[id]" />
        <Stack.Screen
          name="checkout"
          options={{
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="order-confirmation"
          options={{
            gestureEnabled: false,
          }}
        />
      </Stack>
    </QueryClientProvider>
  );
}
