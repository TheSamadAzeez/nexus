import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCartStore } from '@/store/cartStore';
import { useOrderStore } from '@/store/orderStore';

export default function ProfileScreen() {
  const clearCart = useCartStore((state) => state.clearCart);
  const orders = useOrderStore((state) => state.orders);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  const handleClearCart = () => {
    Alert.alert('Clear Cart', 'Are you sure you want to remove all items from your cart?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  };

  return (
    <SafeAreaView className="bg-surface-50 flex-1" edges={['top']}>
      <View className="flex-1 px-4 py-6">
        {/* Profile Header */}
        <View className="mb-8 items-center">
          <View className="bg-primary-100 mb-4 h-24 w-24 items-center justify-center rounded-full">
            <Ionicons name="person" size={48} color="#7c3aed" />
          </View>
          <Text className="text-surface-800 text-xl font-bold">Guest User</Text>
          <Text className="text-surface-500">Welcome to Nexus Shop</Text>
        </View>

        {/* Stats */}
        <View className="mb-6 flex-row">
          <View className="mr-2 flex-1 items-center rounded-2xl bg-white p-4">
            <Text className="text-primary-600 text-2xl font-bold">{orders.length}</Text>
            <Text className="text-surface-500 text-sm">Orders</Text>
          </View>
          <View className="ml-2 flex-1 items-center rounded-2xl bg-white p-4">
            <Text className="text-secondary-500 text-2xl font-bold">{getTotalItems()}</Text>
            <Text className="text-surface-500 text-sm">Cart Items</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="rounded-2xl bg-white">
          <TouchableOpacity className="border-surface-100 flex-row items-center border-b p-4">
            <View className="bg-primary-50 mr-4 h-10 w-10 items-center justify-center rounded-full">
              <Ionicons name="settings-outline" size={20} color="#7c3aed" />
            </View>
            <Text className="text-surface-800 flex-1 font-medium">Settings</Text>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity className="border-surface-100 flex-row items-center border-b p-4">
            <View className="bg-primary-50 mr-4 h-10 w-10 items-center justify-center rounded-full">
              <Ionicons name="help-circle-outline" size={20} color="#7c3aed" />
            </View>
            <Text className="text-surface-800 flex-1 font-medium">Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity className="border-surface-100 flex-row items-center border-b p-4">
            <View className="bg-primary-50 mr-4 h-10 w-10 items-center justify-center rounded-full">
              <Ionicons name="information-circle-outline" size={20} color="#7c3aed" />
            </View>
            <Text className="text-surface-800 flex-1 font-medium">About</Text>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity onPress={handleClearCart} className="flex-row items-center p-4">
            <View className="bg-error-50 mr-4 h-10 w-10 items-center justify-center rounded-full">
              <Ionicons name="trash-outline" size={20} color="#f43f5e" />
            </View>
            <Text className="text-error-500 flex-1 font-medium">Clear Cart</Text>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View className="mt-auto items-center">
          <Text className="text-surface-400 text-sm">Nexus Shop v1.0.0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
