import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import type { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item;

  return (
    <View className="mx-4 mb-3 flex-row rounded-2xl bg-white p-4">
      <View className="bg-surface-50 h-20 w-20 rounded-xl p-2">
        <Image
          source={{ uri: product.image }}
          style={{ width: '100%', height: '100%' }}
          contentFit="contain"
        />
      </View>
      <View className="ml-4 flex-1 justify-between">
        <View>
          <Text className="text-surface-800 font-medium" numberOfLines={2}>
            {product.title}
          </Text>
          <Text className="text-primary-600 mt-1 text-lg font-bold">
            ${Number(product.price).toFixed(2)}
          </Text>
        </View>
        <View className="flex-row items-center justify-between">
          <View className="bg-surface-100 flex-row items-center rounded-full">
            <TouchableOpacity
              onPress={() => onUpdateQuantity(quantity - 1)}
              className="h-8 w-8 items-center justify-center"
              activeOpacity={0.7}>
              <Ionicons name="remove" size={18} color="#475569" />
            </TouchableOpacity>
            <Text className="text-surface-800 min-w-[24px] text-center font-semibold">
              {quantity}
            </Text>
            <TouchableOpacity
              onPress={() => onUpdateQuantity(quantity + 1)}
              className="h-8 w-8 items-center justify-center"
              activeOpacity={0.7}>
              <Ionicons name="add" size={18} color="#475569" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={onRemove} activeOpacity={0.7}>
            <Ionicons name="trash-outline" size={20} color="#f43f5e" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
