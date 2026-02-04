# Nexus Shop 🛍️

A modern mobile shopping application built with React Native (Expo) featuring product browsing, cart management, and checkout flow.

![React Native](https://img.shields.io/badge/React%20Native-0.81-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2054-white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)

## 📹 Demo

<!-- TODO: Replace these placeholders with actual screen recordings -->

|                Home & Browse                |                  Cart & Checkout                  |
| :-----------------------------------------: | :-----------------------------------------------: |
| ![Home Screen](./assets/demo/home_demo.gif) | ![Checkout Flow](./assets/demo/checkout_demo.gif) |

> **Note**: Screen recordings coming soon! The placeholders above will be replaced with actual demo videos.

---

## ✨ Features

- **Product Catalog** - Browse products with search and category filtering
- **Product Details** - View detailed product information with ratings
- **Shopping Cart** - Add, update quantity, and remove items with persistence
- **Checkout Flow** - Complete form with validation for shipping and contact info
- **Order History** - View past orders with status tracking
- **Responsive Design** - Optimized for various device sizes
- **Offline Cart** - Cart persists via AsyncStorage

---

## 🛠️ Tech Stack

| Category         | Technology                 |
| ---------------- | -------------------------- |
| Framework        | React Native (Expo SDK 54) |
| Language         | TypeScript                 |
| Styling          | NativeWind (TailwindCSS)   |
| Data Fetching    | TanStack React Query       |
| State Management | Zustand                    |
| Persistence      | AsyncStorage               |
| Navigation       | Expo Router                |
| API              | MockAPI.io                 |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18 or higher
- **pnpm** (recommended) or npm/yarn
- **iOS Simulator** (macOS only) or **Android Emulator**
- Alternatively, install **Expo Go** app on your physical device

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd nexus
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm start
   ```

### Running on Different Platforms

```bash
# iOS Simulator (macOS only)
pnpm ios

# Android Emulator
pnpm android

# Web Browser
pnpm web
```

Or scan the QR code with the **Expo Go** app on your device.

### Environment Setup (Optional)

The app is pre-configured to use the MockAPI endpoint. No additional environment setup is required for development.

```
API Base URL: https://6983589e9c3efeb892a57259.mockapi.io/api/v1
```

---

## 📁 Project Structure

```
nexus/
├── api/                    # API layer
│   └── products.ts         # Product API functions (MockAPI integration)
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Tab navigation
│   │   ├── _layout.tsx     # Tab bar configuration
│   │   ├── index.tsx       # Home (Product listing)
│   │   ├── cart.tsx        # Shopping cart
│   │   ├── orders.tsx      # Order history
│   │   └── profile.tsx     # User profile
│   ├── product/
│   │   └── [id].tsx        # Product detail screen
│   ├── checkout.tsx        # Checkout form
│   ├── order-confirmation.tsx
│   └── _layout.tsx         # Root layout with providers
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── ProductCard.tsx
│   │   ├── CartItem.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── OrderCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorState.tsx
│   │   └── EmptyState.tsx
│   └── forms/
│       └── Input.tsx       # Form input with validation
├── hooks/
│   └── useProducts.ts      # React Query hooks
├── lib/
│   └── queryClient.ts      # Query client configuration
├── store/
│   ├── cartStore.ts        # Cart state with persistence
│   └── orderStore.ts       # Orders state with persistence
├── types/
│   └── index.ts            # TypeScript interfaces
└── tailwind.config.js      # Custom color palette
```

---

## 🏗️ Architecture & Design Decisions

### Why MockAPI.io?

We chose [MockAPI.io](https://mockapi.io) as our backend for several reasons:

- **Rapid Development** - No need to set up a real backend during prototyping
- **RESTful Interface** - Standard REST endpoints that mirror production patterns
- **Customizable Data** - Easy to modify product data structure without backend changes
- **No Rate Limits** - Suitable for development and demo purposes

The API provides product data with the following structure:

```typescript
interface Product {
  id: string;
  createdAt: string;
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
  rating: number; // Client-side generated (0-5)
}
```

> **Note**: Ratings are generated client-side using a random function since MockAPI doesn't provide rating data.

### Data Fetching with React Query

```
Components → React Query Hooks → API Layer → MockAPI.io
                   ↓
              Cache Layer
```

- **Automatic caching** - Reduces unnecessary network requests
- **Background refetching** - Keeps data fresh
- **Loading & error states** - Handled declaratively
- **Default stale time** - Optimal UX with 5-minute cache

### State Management with Zustand

We use Zustand for client-side state management because:

- **Lightweight** - Minimal bundle size
- **Simple API** - No boilerplate, just hooks
- **Persistence** - AsyncStorage middleware for cart/order data
- **Computed values** - Derived state for totals calculated on-the-fly

```
┌─────────────────────────────────────────────────┐
│                    Zustand                      │
├─────────────────────────────────────────────────┤
│  cartStore.ts        │  orderStore.ts           │
│  ├─ items[]          │  ├─ orders[]             │
│  ├─ addToCart()      │  ├─ addOrder()           │
│  ├─ removeFromCart() │  └─ getOrderById()       │
│  ├─ updateQuantity() │                          │
│  └─ getTotalPrice()  │                          │
└──────────────────────┴──────────────────────────┘
                    ↓
            AsyncStorage (Persistence)
```

### Navigation with Expo Router

- **File-based routing** - Intuitive route management
- **Tab navigation** - Main screens (Home, Cart, Orders, Profile)
- **Stack navigation** - Detail flows (Product → Checkout → Confirmation)

### Styling with NativeWind

- **Tailwind CSS classes** - Rapid, consistent styling
- **Custom color palette** - Primary (violet) / Secondary (coral)
- **Design tokens** - Consistent spacing and typography

---

## 📱 Screens Overview

| Screen             | Description                                   |
| ------------------ | --------------------------------------------- |
| Home               | Product grid with search and category filters |
| Product Detail     | Full product info with add to cart            |
| Cart               | Cart items with quantity controls             |
| Checkout           | Shipping form with validation                 |
| Order Confirmation | Success screen with order ID                  |
| Orders             | Order history list                            |
| Profile            | User stats and settings                       |

---

## 🔗 API Reference

This app uses [MockAPI.io](https://mockapi.io) for product data:

| Endpoint                   | Method | Description          |
| -------------------------- | ------ | -------------------- |
| `/products`                | GET    | Fetch all products   |
| `/products/:id`            | GET    | Fetch single product |
| `/products/category/:name` | GET    | Products by category |

> **Note**: Categories are extracted client-side from the products list since MockAPI doesn't provide a separate categories endpoint.

---

## 🧪 Development

### Available Scripts

```bash
pnpm start      # Start Expo development server
pnpm ios        # Run on iOS Simulator
pnpm android    # Run on Android Emulator
pnpm web        # Run in web browser
pnpm lint       # Run ESLint + Prettier check
pnpm format     # Auto-fix lint and formatting issues
```

### Code Quality

- **ESLint** - Code linting with Expo config
- **Prettier** - Code formatting with Tailwind plugin
- **TypeScript** - Full type safety

---

## 📄 License

MIT
