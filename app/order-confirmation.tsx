import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';

export default function OrderConfirmationScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        {/* Success Animation */}
        <Animated.View entering={FadeInUp.delay(200).springify()} className="mb-8">
          <View className="bg-success-100 h-32 w-32 items-center justify-center rounded-full">
            <View className="bg-success-500 h-24 w-24 items-center justify-center rounded-full">
              <Ionicons name="checkmark" size={60} color="white" />
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400)} className="items-center">
          <Text className="text-surface-900 mb-2 text-2xl font-bold">Order Confirmed!</Text>
          <Text className="text-surface-500 mb-6 text-center">
            Thank you for your purchase. Your order has been placed successfully.
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600)}
          className="bg-surface-50 mb-8 w-full rounded-2xl p-6">
          <Text className="text-surface-500 mb-2 text-center text-sm">Order ID</Text>
          <Text className="text-surface-800 text-center font-mono text-lg font-semibold">
            {orderId}
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(800)} className="w-full items-center">
          <View className="mb-6 flex-row items-center">
            <Ionicons name="mail-outline" size={20} color="#64748b" />
            <Text className="text-surface-500 ml-2">Confirmation sent to your email</Text>
          </View>
        </Animated.View>
      </View>

      {/* Bottom Buttons */}
      <Animated.View entering={FadeInDown.delay(1000)} className="px-6 pb-8">
        <TouchableOpacity
          onPress={() => router.push('/(tabs)/orders')}
          className="bg-primary-600 mb-3 items-center rounded-xl py-4"
          activeOpacity={0.8}>
          <Text className="font-semibold text-white">View My Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace('/(tabs)')}
          className="border-surface-200 items-center rounded-xl border bg-white py-4"
          activeOpacity={0.8}>
          <Text className="text-surface-700 font-semibold">Continue Shopping</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}
