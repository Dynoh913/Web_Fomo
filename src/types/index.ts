export type Category = 'all' | (string & {});

export type ProductCategory = string;

export type UserRole = 'admin' | 'user';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
}

export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  description: string;
  createdAt?: number;
}

export interface Review {
  id: string;
  author: string;
  usageDuration: string;
  stillUsing: boolean;
  rating: number;
  comment: string;
  isFomoPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  trendTag: string;
  hypeScore: number;
  actualUsageRate: number;
  regretRate: number;
  avgUsagePerMonth: number;
  shortRealityNote: string;
  reviews: Review[];
  createdAt?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: number;
  cooldownBypassed: boolean;
}

export interface SavedFomoRecord {
  id: string;
  productName: string;
  amountSaved: number;
  category: ProductCategory;
  date: string;
}

export interface PurchasedRecord {
  id: string;
  productName: string;
  amountSpent: number;
  category: ProductCategory;
  quantity: number;
  date: string;
}
