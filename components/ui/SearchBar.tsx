import { View, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search products...',
}: SearchBarProps) {
  return (
    <View className="bg-surface-100 mx-4 mb-3 flex-row items-center rounded-xl px-4 py-3">
      <Ionicons name="search" size={20} color="#64748b" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        className="text-surface-800 ml-3 flex-1 text-base"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <Ionicons name="close-circle" size={20} color="#94a3b8" onPress={() => onChangeText('')} />
      )}
    </View>
  );
}
