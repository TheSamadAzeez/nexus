import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Order } from '@/types';

interface OrderCardProps {
  order: Order;
  onPress?: () => void;
}

export function OrderCard({ order, onPress }: OrderCardProps) {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success-100 text-success-600';
      case 'shipped':
        return 'bg-primary-100 text-primary-600';
      case 'delivered':
        return 'bg-surface-100 text-surface-600';
      default:
        return 'bg-warning-100 text-warning-600';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className="mx-4 mb-3 rounded-2xl bg-white p-4"
      activeOpacity={0.8}
      disabled={!onPress}>
      <View className="mb-3 flex-row items-center justify-between">
        <View>
          <Text className="text-surface-500 text-xs">Order ID</Text>
          <Text className="text-surface-800 font-semibold">{order.id}</Text>
        </View>
        <View className={`rounded-full px-3 py-1 ${getStatusColor(order.status).split(' ')[0]}`}>
          <Text
            className={`text-xs font-medium capitalize ${getStatusColor(order.status).split(' ')[1]}`}>
            {order.status}
          </Text>
        </View>
      </View>

      <View className="mb-3 flex-row items-center">
        <Ionicons name="calendar-outline" size={16} color="#64748b" />
        <Text className="text-surface-500 ml-2 text-sm">{formatDate(order.createdAt)}</Text>
      </View>

      <View className="mb-3 flex-row items-center">
        <Ionicons name="cube-outline" size={16} color="#64748b" />
        <Text className="text-surface-500 ml-2 text-sm">
          {order.items.length} item{order.items.length > 1 ? 's' : ''}
        </Text>
      </View>

      <View className="border-surface-100 flex-row items-center justify-between border-t pt-3">
        <Text className="text-surface-500 text-sm">Total</Text>
        <Text className="text-primary-600 text-lg font-bold">${order.total.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}
