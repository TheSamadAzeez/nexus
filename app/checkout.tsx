import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCartStore } from '@/store/cartStore';
import { useOrderStore } from '@/store/orderStore';
import { Input } from '@/components/forms/Input';
import type { CheckoutFormData } from '@/types';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export default function CheckoutScreen() {
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useOrderStore((state) => state.addOrder);

  const [formData, setFormData] = useState<CheckoutFormData>({
    address: {
      fullName: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    },
    contact: {
      email: '',
      phone: '',
    },
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPrice = getTotalPrice();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Full Name
    if (!formData.address.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.contact.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.contact.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Phone
    if (!formData.contact.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    // Address fields
    if (!formData.address.street.trim()) {
      newErrors.street = 'Street address is required';
    }
    if (!formData.address.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.address.state.trim()) {
      newErrors.state = 'State is required';
    }
    if (!formData.address.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    }
    if (!formData.address.country.trim()) {
      newErrors.country = 'Country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Create order
    const order = addOrder(items, totalPrice, formData);

    // Clear cart
    clearCart();

    setIsSubmitting(false);

    // Navigate to confirmation
    router.replace({
      pathname: '/order-confirmation',
      params: { orderId: order.id },
    });
  };

  const updateAddress = (field: keyof typeof formData.address, value: string) => {
    setFormData((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const updateContact = (field: keyof typeof formData.contact, value: string) => {
    setFormData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value },
    }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <SafeAreaView className="bg-surface-50 flex-1" edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        {/* Fixed Close Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-surface-100 absolute right-4 top-4 z-10 h-10 w-10 items-center justify-center rounded-full"
          activeOpacity={0.7}>
          <Ionicons name="close" size={24} color="#374151" />
        </TouchableOpacity>

        <ScrollView
          className="flex-1 px-4 py-4"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* Top spacing for close button */}
          <View className="h-12" />

          {/* Contact Information */}
          <View className="mb-6 rounded-2xl bg-white p-4">
            <Text className="text-surface-800 mb-4 text-lg font-semibold">Contact Information</Text>
            <Input
              label="Email"
              value={formData.contact.email}
              onChangeText={(v) => updateContact('email', v)}
              placeholder="your@email.com"
              keyboardType="email-address"
              error={errors.email}
            />
            <Input
              label="Phone Number"
              value={formData.contact.phone}
              onChangeText={(v) => updateContact('phone', v)}
              placeholder="+1 234 567 8900"
              keyboardType="phone-pad"
              error={errors.phone}
            />
          </View>

          {/* Shipping Address */}
          <View className="mb-6 rounded-2xl bg-white p-4">
            <Text className="text-surface-800 mb-4 text-lg font-semibold">Shipping Address</Text>
            <Input
              label="Full Name"
              value={formData.address.fullName}
              onChangeText={(v) => updateAddress('fullName', v)}
              placeholder="John Doe"
              error={errors.fullName}
            />
            <Input
              label="Street Address"
              value={formData.address.street}
              onChangeText={(v) => updateAddress('street', v)}
              placeholder="123 Main Street"
              error={errors.street}
            />
            <View className="flex-row">
              <View className="mr-2 flex-1">
                <Input
                  label="City"
                  value={formData.address.city}
                  onChangeText={(v) => updateAddress('city', v)}
                  placeholder="New York"
                  error={errors.city}
                />
              </View>
              <View className="ml-2 flex-1">
                <Input
                  label="State"
                  value={formData.address.state}
                  onChangeText={(v) => updateAddress('state', v)}
                  placeholder="NY"
                  error={errors.state}
                />
              </View>
            </View>
            <View className="flex-row">
              <View className="mr-2 flex-1">
                <Input
                  label="ZIP Code"
                  value={formData.address.zipCode}
                  onChangeText={(v) => updateAddress('zipCode', v)}
                  placeholder="10001"
                  keyboardType="numeric"
                  error={errors.zipCode}
                />
              </View>
              <View className="ml-2 flex-1">
                <Input
                  label="Country"
                  value={formData.address.country}
                  onChangeText={(v) => updateAddress('country', v)}
                  placeholder="United States"
                  error={errors.country}
                />
              </View>
            </View>
          </View>

          {/* Order Summary */}
          <View className="mb-6 rounded-2xl bg-white p-4">
            <Text className="text-surface-800 mb-4 text-lg font-semibold">Order Summary</Text>
            {items.map((item) => (
              <View key={item.product.id} className="mb-2 flex-row justify-between">
                <Text className="text-surface-600 flex-1" numberOfLines={1}>
                  {item.product.title} × {item.quantity}
                </Text>
                <Text className="text-surface-800 ml-4 font-medium">
                  ${(Number(item.product.price) * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
            <View className="border-surface-100 mt-3 flex-row justify-between border-t pt-3">
              <Text className="text-surface-800 font-semibold">Total</Text>
              <Text className="text-primary-600 text-lg font-bold">${totalPrice.toFixed(2)}</Text>
            </View>
          </View>
        </ScrollView>

        {/* Place Order Button */}
        <View className="border-surface-200 border-t bg-white px-4 pb-4 pt-4">
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={isSubmitting}
            className={`items-center rounded-xl py-4 ${
              isSubmitting ? 'bg-surface-300' : 'bg-primary-600'
            }`}
            activeOpacity={0.8}>
            <Text className="text-lg font-semibold text-white">
              {isSubmitting ? 'Processing...' : `Place Order • $${totalPrice.toFixed(2)}`}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
