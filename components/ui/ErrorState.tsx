import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'Something went wrong. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <View className="bg-surface-50 flex-1 items-center justify-center px-6">
      <View className="bg-error-100 mb-4 h-20 w-20 items-center justify-center rounded-full">
        <Ionicons name="alert-circle" size={40} color="#f43f5e" />
      </View>
      <Text className="text-surface-800 mb-2 text-center text-lg font-semibold">Oops!</Text>
      <Text className="text-surface-500 mb-6 text-center">{message}</Text>
      {onRetry && (
        <TouchableOpacity
          onPress={onRetry}
          className="bg-primary-600 rounded-full px-6 py-3"
          activeOpacity={0.8}>
          <Text className="font-semibold text-white">Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
