import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useCartStore } from '@/store/cartStore';
import { CartItem } from '@/components/ui/CartItem';
import { EmptyState } from '@/components/ui/EmptyState';

export default function CartScreen() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  if (items.length === 0) {
    return (
      <SafeAreaView className="bg-surface-50 flex-1" edges={['top']}>
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          message="Add some products to get started"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="bg-surface-50 flex-1" edges={['top']}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="py-4">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onUpdateQuantity={(qty) => updateQuantity(item.product.id, qty)}
              onRemove={() => removeFromCart(item.product.id)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Order Summary */}
      <View className="border-surface-200 border-t bg-white px-4 pb-8 pt-4">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-surface-500">Items ({totalItems})</Text>
          <Text className="text-surface-800 font-medium">${totalPrice.toFixed(2)}</Text>
        </View>
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-surface-500">Shipping</Text>
          <Text className="text-success-600 font-medium">Free</Text>
        </View>
        <View className="border-surface-100 mb-4 flex-row items-center justify-between border-t pt-4">
          <Text className="text-surface-800 text-lg font-bold">Total</Text>
          <Text className="text-primary-600 text-xl font-bold">${totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/checkout')}
          className="bg-primary-600 items-center rounded-xl py-4"
          activeOpacity={0.8}>
          <Text className="text-lg font-semibold text-white">Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
