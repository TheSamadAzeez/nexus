import type { Product } from '@/types';

const BASE_URL = 'https://6983589e9c3efeb892a57259.mockapi.io/api/v1';

// Generate a random rating from 0 to 5 with one decimal place
function generateRandomRating(): number {
  return Math.round(Math.random() * 50) / 10;
}

// Add random rating to a product
function addRandomRating(product: Product): Product {
  return {
    ...product,
    rating: generateRandomRating(),
  };
}

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  const products: Product[] = await response.json();
  return products.map(addRandomRating);
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  const product: Product = await response.json();
  return addRandomRating(product);
}

export async function fetchCategories(): Promise<string[]> {
  // MockAPI doesn't have a separate categories endpoint,
  // so we extract unique categories from products
  const products = await fetchProducts();
  const categories = [...new Set(products.map((p) => p.category))];
  return categories.sort();
}

export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products/category/${category}`);
  if (!response.ok) {
    throw new Error('Failed to fetch products by category');
  }
  return response.json();
}
