import { memo } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { Product } from '@/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

export const ProductCard = memo(function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} asChild>
      <TouchableOpacity
        className="mb-4 overflow-hidden rounded-2xl bg-white"
        style={{ width: CARD_WIDTH }}
        activeOpacity={0.9}>
        <View className="relative bg-white p-4">
          <Image
            source={{ uri: product.image }}
            style={{ width: '100%', height: CARD_WIDTH - 32 }}
            contentFit="contain"
            transition={200}
          />
          {/* Rating Badge */}
          <View className="bg-surface-900/80 absolute right-2 top-2 flex-row items-center rounded-full px-2 py-1">
            <Ionicons name="star" size={12} color="#fbbf24" />
            <Text className="ml-1 text-xs font-medium text-white">{product.rating.toFixed(1)}</Text>
          </View>
        </View>
        <View className="p-3">
          <Text
            className="text-primary-600 text-xs font-medium uppercase tracking-wide"
            numberOfLines={1}>
            {product.category}
          </Text>
          <Text className="text-surface-800 mt-1 text-sm font-medium" numberOfLines={2}>
            {product.title}
          </Text>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-surface-900 text-lg font-bold">
              ${Number(product.price).toFixed(2)}
            </Text>
            {onAddToCart && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  onAddToCart();
                }}
                className="bg-primary-600 h-8 w-8 items-center justify-center rounded-full"
                activeOpacity={0.8}>
                <Ionicons name="add" size={20} color="white" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
});
