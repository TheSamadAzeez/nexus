import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProduct } from '@/hooks/useProducts';
import { useCartStore } from '@/store/cartStore';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorState } from '@/components/ui/ErrorState';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: product, isLoading, isError, refetch } = useProduct(Number(id));
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      router.push('/(tabs)/cart');
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  if (isError || !product) {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <>
      <Stack.Screen />
      {/* the edges prop is used to prevent the safe area from being cut off by the bottom of the screen */}
      <SafeAreaView className="flex-1 bg-white" edges={['bottom', 'top']}>
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute left-4 top-20 z-10 h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm"
          activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={24} color="#1f2937" />
        </TouchableOpacity>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Product Image */}
          <View className="bg-surface-50 items-center px-8 py-12">
            <Image
              source={{ uri: product.image }}
              style={{ width: 280, height: 280 }}
              contentFit="contain"
              transition={300}
            />
          </View>

          {/* Product Info */}
          <View className="px-6 py-6">
            {/* Category & Rating */}
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-primary-600 text-sm font-medium uppercase tracking-wide">
                {product.category}
              </Text>
              <View className="flex-row items-center">
                <Ionicons name="star" size={16} color="#fbbf24" />
                <Text className="text-surface-700 ml-1 font-medium">
                  {product.rating.toFixed(1)}
                </Text>
              </View>
            </View>

            {/* Title */}
            <Text className="text-surface-900 mb-4 text-2xl font-bold">{product.title}</Text>

            {/* Price */}
            <Text className="text-primary-600 mb-6 text-3xl font-bold">
              ${Number(product.price).toFixed(2)}
            </Text>

            {/* Description */}
            <Text className="text-surface-800 mb-4 text-base font-semibold">Description</Text>
            <Text className="text-surface-600 mb-8 text-base leading-6">{product.description}</Text>

            {/* Features */}
            <View className="bg-surface-50 mb-8 rounded-2xl p-4">
              <View className="mb-3 flex-row items-center">
                <Ionicons name="shield-checkmark" size={20} color="#10b981" />
                <Text className="text-surface-700 ml-3">Quality Guaranteed</Text>
              </View>
              <View className="mb-3 flex-row items-center">
                <Ionicons name="car" size={20} color="#10b981" />
                <Text className="text-surface-700 ml-3">Free Shipping</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="refresh" size={20} color="#10b981" />
                <Text className="text-surface-700 ml-3">30 Days Return Policy</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Add to Cart Button */}
        <View className="border-surface-100 border-t bg-white px-6 pb-4 pt-4">
          <TouchableOpacity
            onPress={handleAddToCart}
            className="bg-primary-600 flex-row items-center justify-center rounded-xl py-4"
            activeOpacity={0.8}>
            <Ionicons name="cart" size={24} color="white" />
            <Text className="ml-2 text-lg font-semibold text-white">Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}
