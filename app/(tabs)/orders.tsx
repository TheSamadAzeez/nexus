import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOrderStore } from '@/store/orderStore';
import { OrderCard } from '@/components/ui/OrderCard';
import { EmptyState } from '@/components/ui/EmptyState';

export default function OrdersScreen() {
  const orders = useOrderStore((state) => state.orders);

  if (orders.length === 0) {
    return (
      <SafeAreaView className="bg-surface-50 flex-1" edges={['top']}>
        <EmptyState
          icon="receipt-outline"
          title="No orders yet"
          message="Your order history will appear here"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="bg-surface-50 flex-1" edges={['top']}>
      <ScrollView className="flex-1 py-4" showsVerticalScrollIndicator={false}>
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
