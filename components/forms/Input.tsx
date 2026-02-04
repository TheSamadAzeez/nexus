import { View, Text, TextInput, type TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
}

export function Input({ label, error, ...props }: InputProps) {
  return (
    <View className="mb-4">
      <Text className="text-surface-700 mb-2 text-sm font-medium">{label}</Text>
      <TextInput
        className={`text-surface-800 rounded-xl border bg-white px-4 py-3 text-base ${
          error ? 'border-error-500' : 'border-surface-200'
        }`}
        placeholderTextColor="#94a3b8"
        autoCapitalize="none"
        {...props}
      />
      {error && <Text className="text-error-500 mt-1 text-sm">{error}</Text>}
    </View>
  );
}
