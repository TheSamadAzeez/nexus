import { ScrollView, TouchableOpacity, Text } from 'react-native';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const formatCategory = (cat: string) => cat.charAt(0).toUpperCase() + cat.slice(1);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8, alignItems: 'center' }}
      style={{ flexGrow: 0 }}
      className="mb-4">
      <TouchableOpacity
        onPress={() => onSelectCategory(null)}
        className={`rounded-full px-4 py-2 ${
          selectedCategory === null ? 'bg-primary-600' : 'border-surface-200 border bg-white'
        }`}
        activeOpacity={0.7}>
        <Text
          numberOfLines={1}
          className={`font-medium ${
            selectedCategory === null ? 'text-white' : 'text-surface-600'
          }`}>
          All
        </Text>
      </TouchableOpacity>
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          onPress={() => onSelectCategory(category)}
          className={`rounded-full px-4 py-2 ${
            selectedCategory === category ? 'bg-primary-600' : 'border-surface-200 border bg-white'
          }`}
          activeOpacity={0.7}>
          <Text
            numberOfLines={1}
            className={`font-medium ${
              selectedCategory === category ? 'text-white' : 'text-surface-600'
            }`}>
            {formatCategory(category)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
