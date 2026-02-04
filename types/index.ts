// Product types from MockAPI
export interface Product {
  id: string;
  createdAt: string;
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
  rating: number;
}

// Cart types
export interface CartItem {
  product: Product;
  quantity: number;
}

// Order types
export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  shippingAddress: Address;
  contactInfo: ContactInfo;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
}

// Checkout form data
export interface CheckoutFormData {
  address: Address;
  contact: ContactInfo;
}
