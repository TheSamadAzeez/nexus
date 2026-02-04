import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
}

export function EmptyState({ icon = 'cube-outline', title, message }: EmptyStateProps) {
  return (
    <View className="bg-surface-50 flex-1 items-center justify-center px-6">
      <View className="bg-surface-100 mb-4 h-24 w-24 items-center justify-center rounded-full">
        <Ionicons name={icon} size={48} color="#94a3b8" />
      </View>
      <Text className="text-surface-800 mb-2 text-center text-lg font-semibold">{title}</Text>
      <Text className="text-surface-500 text-center">{message}</Text>
    </View>
  );
}
