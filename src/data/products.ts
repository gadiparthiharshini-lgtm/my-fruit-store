export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  inStock: boolean;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    category: "Electronics",
    rating: 4.5,
    reviews: 234,
    description: "Experience premium sound quality with our wireless headphones. Features active noise cancellation, 30-hour battery life, and superior comfort.",
    features: ["Active Noise Cancellation", "30-hour battery life", "Bluetooth 5.0", "Premium comfort padding"],
    inStock: true
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 449.99,
    originalPrice: 599.99,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300",
    category: "Electronics",
    rating: 4.8,
    reviews: 512,
    description: "Stay connected and track your fitness with our advanced smartwatch. Features heart rate monitoring, GPS, and 7-day battery life.",
    features: ["Heart rate monitoring", "GPS tracking", "7-day battery life", "Water resistant"],
    inStock: true
  },
  {
    id: 3,
    name: "Organic Cotton T-Shirt",
    price: 29.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300",
    category: "Fashion",
    rating: 4.3,
    reviews: 128,
    description: "Comfortable and sustainable organic cotton t-shirt. Perfect for everyday wear with a modern fit.",
    features: ["100% organic cotton", "Modern fit", "Machine washable", "Multiple colors"],
    inStock: true
  },
  {
    id: 4,
    name: "Professional Camera Lens",
    price: 899.99,
    originalPrice: 1199.99,
    image: "https://images.unsplash.com/photo-1512790182412-b1916a304d5d?w=300",
    category: "Photography",
    rating: 4.7,
    reviews: 89,
    description: "Professional-grade camera lens for stunning photography. Perfect for portraits and landscapes.",
    features: ["50mm focal length", "f/1.4 aperture", "Auto focus", "Image stabilization"],
    inStock: false
  },
  {
    id: 5,
    name: "Yoga Mat Premium",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=300",
    category: "Sports",
    rating: 4.6,
    reviews: 342,
    description: "Premium yoga mat with extra cushioning and non-slip surface. Perfect for all types of yoga practice.",
    features: ["6mm thickness", "Non-slip surface", "Eco-friendly materials", "Carrying strap included"],
    inStock: true
  },
  {
    id: 6,
    name: "Coffee Maker Deluxe",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300",
    category: "Home",
    rating: 4.4,
    reviews: 567,
    description: "Brew the perfect coffee every time with our deluxe coffee maker. Features programmable settings and thermal carafe.",
    features: ["Programmable settings", "Thermal carafe", "12-cup capacity", "Auto shut-off"],
    inStock: true
  },
  {
    id: 7,
    name: "Running Shoes Pro",
    price: 159.99,
    originalPrice: 189.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
    category: "Sports",
    rating: 4.5,
    reviews: 892,
    description: "Professional running shoes designed for comfort and performance. Features advanced cushioning technology.",
    features: ["Advanced cushioning", "Breathable mesh", "Durable outsole", "Lightweight design"],
    inStock: true
  },
  {
    id: 8,
    name: "Laptop Backpack",
    price: 69.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
    category: "Accessories",
    rating: 4.2,
    reviews: 234,
    description: "Durable laptop backpack with multiple compartments and USB charging port. Perfect for work and travel.",
    features: ["15.6\" laptop compartment", "USB charging port", "Water resistant", "Multiple pockets"],
    inStock: true
  }
];

export const categories: Category[] = [
  { id: 1, name: "All", icon: "fa-th" },
  { id: 2, name: "Electronics", icon: "fa-laptop" },
  { id: 3, name: "Fashion", icon: "fa-tshirt" },
  { id: 4, name: "Home", icon: "fa-home" },
  { id: 5, name: "Sports", icon: "fa-running" },
  { id: 6, name: "Photography", icon: "fa-camera" },
  { id: 7, name: "Accessories", icon: "fa-shopping-bag" }
];
