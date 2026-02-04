import { useState, useMemo, useCallback } from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProducts, useCategories } from '@/hooks/useProducts';
import { useCartStore } from '@/store/cartStore';
import { ProductCard } from '@/components/ui/ProductCard';
import { SearchBar } from '@/components/ui/SearchBar';
import { CategoryFilter } from '@/components/ui/CategoryFilter';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: products, isLoading, isError, refetch, isRefetching } = useProducts();
  const { data: categories = [] } = useCategories();
  const addToCart = useCartStore((state) => state.addToCart);

  // Memoized callback to prevent new function creation on each render
  const handleAddToCart = useCallback(
    (product: Parameters<typeof addToCart>[0]) => {
      addToCart(product);
    },
    [addToCart]
  );

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let filtered = products;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) => p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [products, selectedCategory, searchQuery]);

  // Memoized renderItem to prevent re-creating function on each render
  const renderItem = useCallback(
    ({ item }: { item: (typeof filteredProducts)[0] }) => (
      <ProductCard product={item} onAddToCart={() => handleAddToCart(item)} />
    ),
    [handleAddToCart]
  );

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <SafeAreaView className="bg-surface-50 flex-1" edges={['top']}>
      <View className="flex-1">
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        {filteredProducts.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No products found"
            message="Try adjusting your search or filters"
          />
        ) : (
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            contentContainerStyle={flatListStyles.contentContainer}
            columnWrapperStyle={flatListStyles.columnWrapper}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#7c3aed" />
            }
            renderItem={renderItem}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

// Extracted styles to prevent new object creation on each render
const flatListStyles = {
  contentContainer: { paddingHorizontal: 16, paddingBottom: 16 },
  columnWrapper: { justifyContent: 'space-between' as const },
};
