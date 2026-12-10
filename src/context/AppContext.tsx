import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { DEFAULT_CATEGORIES, MOCK_PRODUCTS } from '../data/mockProducts';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import type {
  CartItem,
  CategoryItem,
  Product,
  PurchasedRecord,
  Review,
  SavedFomoRecord,
  UserProfile,
  UserRole,
} from '../types';

const STORAGE_KEYS = {
  categories: 'sobercart_categories_v2',
  products: 'sobercart_products_v2',
  cart: 'sobercart_cart_v1',
  monthlyBudget: 'sobercart_budget_v1',
  hourlyWage: 'sobercart_wage_v1',
  savedRecords: 'sobercart_saved_v1',
  purchasedHistory: 'sobercart_purchased_v1',
} as const;

const DEFAULT_MONTHLY_BUDGET = 2_000_000;
const DEFAULT_HOURLY_WAGE = 25_000;

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function slugifyCategory(name: string): string {
  const base = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return base || `cat-${Date.now()}`;
}

export interface AddProductInput {
  name: string;
  category: string;
  price: number;
  image: string;
  trendTag: string;
  hypeScore: number;
  actualUsageRate: number;
  avgUsagePerMonth: number;
  shortRealityNote: string;
  initialRating: number;
  initialReviewComment: string;
  initialReviewAuthor?: string;
}

export interface AppContextValue {
  firebaseReady: boolean;
  user: UserProfile | null;
  isAdmin: boolean;
  authLoading: boolean;
  categories: CategoryItem[];
  products: Product[];
  cart: CartItem[];
  monthlyBudget: number;
  hourlyWage: number;
  savedRecords: SavedFomoRecord[];
  purchasedHistory: PurchasedRecord[];
  totalSavedMoney: number;
  totalSpentThisMonth: number;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    displayName: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  addCategory: (
    name: string,
    icon: string,
    description: string
  ) => Promise<CategoryItem>;
  deleteCategory: (categoryId: string) => Promise<void>;
  addProduct: (input: AddProductInput) => Promise<Product>;
  deleteProduct: (productId: string) => Promise<void>;
  addReview: (productId: string, review: Omit<Review, 'id'>) => Promise<void>;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  skipAndSaveFomo: (productId: string) => SavedFomoRecord | null;
  bypassCooldown: (productId: string) => void;
  checkoutCart: (productIds: string[]) => void;
  setMonthlyBudget: (budget: number) => void;
  setHourlyWage: (wage: number) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);

  const [categories, setCategories] = useState<CategoryItem[]>(() =>
    loadFromStorage<CategoryItem[]>(STORAGE_KEYS.categories, DEFAULT_CATEGORIES)
  );
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(STORAGE_KEYS.products, MOCK_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [monthlyBudget, setMonthlyBudgetState] = useState<number>(() =>
    loadFromStorage<number>(STORAGE_KEYS.monthlyBudget, DEFAULT_MONTHLY_BUDGET)
  );
  const [hourlyWage, setHourlyWageState] = useState<number>(() =>
    loadFromStorage<number>(STORAGE_KEYS.hourlyWage, DEFAULT_HOURLY_WAGE)
  );
  const [savedRecords, setSavedRecords] = useState<SavedFomoRecord[]>(() =>
    loadFromStorage<SavedFomoRecord[]>(STORAGE_KEYS.savedRecords, [])
  );
  const [purchasedHistory, setPurchasedHistory] = useState<PurchasedRecord[]>(
    () =>
      loadFromStorage<PurchasedRecord[]>(STORAGE_KEYS.purchasedHistory, [])
  );

  // LocalStorage sync for offline / unconfigured mode
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.categories, categories);
  }, [categories]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.products, products);
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.monthlyBudget, monthlyBudget);
  }, [monthlyBudget]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.hourlyWage, hourlyWage);
  }, [hourlyWage]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.savedRecords, savedRecords);
  }, [savedRecords]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.purchasedHistory, purchasedHistory);
  }, [purchasedHistory]);

  // Firebase Auth listener
  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setAuthLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setAuthLoading(false);
        return;
      }

      try {
        const userRef = doc(db!, 'users', firebaseUser.uid);
        const snap = await getDoc(userRef);

        if (snap.exists()) {
          const data = snap.data();
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName:
              data.displayName || firebaseUser.displayName || 'Sinh viên',
            role: (data.role as UserRole) || 'user',
          });
          if (typeof data.monthlyBudget === 'number') {
            setMonthlyBudgetState(data.monthlyBudget);
          }
          if (typeof data.hourlyWage === 'number') {
            setHourlyWageState(data.hourlyWage);
          }
          if (Array.isArray(data.savedRecords)) {
            setSavedRecords(data.savedRecords as SavedFomoRecord[]);
          }
          if (Array.isArray(data.purchasedHistory)) {
            setPurchasedHistory(data.purchasedHistory as PurchasedRecord[]);
          }
        } else {
          const newProfile: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'Sinh viên',
            role: 'user',
          };
          await setDoc(userRef, {
            ...newProfile,
            monthlyBudget: DEFAULT_MONTHLY_BUDGET,
            hourlyWage: DEFAULT_HOURLY_WAGE,
            savedRecords: [],
            purchasedHistory: [],
            createdAt: Date.now(),
          });
          setUser(newProfile);
        }
      } catch {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || 'Sinh viên',
          role: 'user',
        });
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Real-time Firestore listeners for categories & products
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const unsubCategories = onSnapshot(
      collection(db, 'categories'),
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<CategoryItem, 'id'>),
          }));
          list.sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0));
          setCategories(list);
        }
      },
      () => {
        // Fallback silently to local categories if rules/network fail
      }
    );

    const unsubProducts = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<Product, 'id'>),
          }));
          list.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
          setProducts(list);
        }
      },
      () => {
        // Fallback silently to local products if rules/network fail
      }
    );

    return () => {
      unsubCategories();
      unsubProducts();
    };
  }, []);

  // Seed default categories & products into Firestore when Admin first logs in on empty DB
  useEffect(() => {
    if (!isFirebaseConfigured || !db || user?.role !== 'admin') return;

    const seedIfEmpty = async () => {
      try {
        const catSnap = await getDocs(collection(db!, 'categories'));
        if (catSnap.empty) {
          await Promise.all(
            DEFAULT_CATEGORIES.map((cat, idx) =>
              setDoc(doc(db!, 'categories', cat.id), {
                name: cat.name,
                icon: cat.icon,
                description: cat.description,
                createdAt: Date.now() + idx,
              })
            )
          );
        }

        const prodSnap = await getDocs(collection(db!, 'products'));
        if (prodSnap.empty) {
          await Promise.all(
            MOCK_PRODUCTS.map((prod, idx) =>
              setDoc(doc(db!, 'products', prod.id), {
                ...prod,
                createdAt: Date.now() - idx * 1000,
              })
            )
          );
        }
      } catch {
        // Ignore if rules block seeding
      }
    };

    void seedIfEmpty();
  }, [user?.role]);

  const isAdmin = user?.role === 'admin';

  const totalSavedMoney = useMemo(
    () => savedRecords.reduce((sum, item) => sum + item.amountSaved, 0),
    [savedRecords]
  );

  const totalSpentThisMonth = useMemo(
    () => purchasedHistory.reduce((sum, item) => sum + item.amountSpent, 0),
    [purchasedHistory]
  );

  const syncUserFields = (fields: Record<string, unknown>) => {
    if (!isFirebaseConfigured || !db || !user) return;
    void updateDoc(doc(db, 'users', user.uid), fields).catch(() => {});
  };

  const login = async (email: string, password: string) => {
    if (!auth) throw new Error('Firebase chưa được cấu hình trong file .env');
    await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const register = async (
    email: string,
    password: string,
    displayName: string
  ) => {
    if (!auth || !db)
      throw new Error('Firebase chưa được cấu hình trong file .env');
    const cred = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    const cleanName = displayName.trim() || 'Sinh viên';
    await updateProfile(cred.user, { displayName: cleanName });
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      email: cred.user.email || email.trim(),
      displayName: cleanName,
      role: 'user',
      monthlyBudget,
      hourlyWage,
      savedRecords,
      purchasedHistory,
      createdAt: Date.now(),
    });
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  const addCategory = async (
    name: string,
    icon: string,
    description: string
  ): Promise<CategoryItem> => {
    const baseSlug = slugifyCategory(name);
    const uniqueId = categories.some((c) => c.id === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const newCat: CategoryItem = {
      id: uniqueId,
      name: name.trim(),
      icon: icon.trim() || '📦',
      description:
        description.trim() || 'Danh mục sản phẩm do quản trị viên thêm',
      createdAt: Date.now(),
    };

    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'categories', newCat.id), newCat);
    } else {
      setCategories((prev) => [...prev, newCat]);
    }
    return newCat;
  };

  const deleteCategory = async (categoryId: string) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'categories', categoryId));
    } else {
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    }
  };

  const addProduct = async (input: AddProductInput): Promise<Product> => {
    const id = `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const regretRate = Math.max(5, Math.min(95, 100 - input.actualUsageRate));

    const initialReview: Review = {
      id: `rev-${Date.now()}`,
      author: input.initialReviewAuthor?.trim() || user?.displayName || 'Admin',
      usageDuration: 'Đánh giá ban đầu',
      stillUsing: input.actualUsageRate >= 50,
      rating: input.initialRating,
      comment:
        input.initialReviewComment.trim() ||
        input.shortRealityNote.trim() ||
        'Sản phẩm mới được thêm vào danh mục.',
      isFomoPurchase: input.hypeScore > 75 && input.actualUsageRate < 50,
    };

    const newProduct: Product = {
      id,
      name: input.name.trim(),
      category: input.category,
      price: Math.max(0, input.price),
      image: input.image.trim(),
      trendTag: input.trendTag.trim() || 'Mới thêm',
      hypeScore: input.hypeScore,
      actualUsageRate: input.actualUsageRate,
      regretRate,
      avgUsagePerMonth: Math.max(1, input.avgUsagePerMonth),
      shortRealityNote:
        input.shortRealityNote.trim() ||
        'Hãy cân nhắc nhu cầu sử dụng thực tế trước khi chốt đơn.',
      reviews: [initialReview],
      createdAt: Date.now(),
    };

    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'products', newProduct.id), newProduct);
    } else {
      setProducts((prev) => [newProduct, ...prev]);
    }
    return newProduct;
  };

  const deleteProduct = async (productId: string) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'products', productId));
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    }
  };

  const addReview = async (
    productId: string,
    review: Omit<Review, 'id'>
  ): Promise<void> => {
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    const target = products.find((p) => p.id === productId);
    const updatedReviews = target ? [newReview, ...target.reviews] : [newReview];

    if (isFirebaseConfigured && db && target) {
      await updateDoc(doc(db, 'products', productId), {
        reviews: updatedReviews,
      });
    } else {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === productId
            ? { ...product, reviews: updatedReviews }
            : product
        )
      );
    }
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: 1,
          addedAt: Date.now(),
          cooldownBypassed: false,
        },
      ];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const skipAndSaveFomo = (productId: string): SavedFomoRecord | null => {
    const target = cart.find((item) => item.product.id === productId);
    if (!target) return null;

    const record: SavedFomoRecord = {
      id: `saved-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productName: target.product.name,
      amountSaved: target.product.price * target.quantity,
      category: target.product.category,
      date: new Date().toISOString(),
    };

    const nextSaved = [record, ...savedRecords];
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    setSavedRecords(nextSaved);
    syncUserFields({ savedRecords: nextSaved });
    return record;
  };

  const bypassCooldown = (productId: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, cooldownBypassed: true }
          : item
      )
    );
  };

  const checkoutCart = (productIds: string[]) => {
    const idSet = new Set(productIds);
    const itemsToBuy = cart.filter((item) => idSet.has(item.product.id));
    if (itemsToBuy.length === 0) return;

    const now = new Date().toISOString();
    const newPurchases: PurchasedRecord[] = itemsToBuy.map((item) => ({
      id: `buy-${Date.now()}-${item.product.id}`,
      productName: item.product.name,
      amountSpent: item.product.price * item.quantity,
      category: item.product.category,
      quantity: item.quantity,
      date: now,
    }));

    const nextPurchased = [...newPurchases, ...purchasedHistory];
    setPurchasedHistory(nextPurchased);
    setCart((prev) => prev.filter((item) => !idSet.has(item.product.id)));
    syncUserFields({ purchasedHistory: nextPurchased });
  };

  const setMonthlyBudget = (budget: number) => {
    const safe = Math.max(0, budget);
    setMonthlyBudgetState(safe);
    syncUserFields({ monthlyBudget: safe });
  };

  const setHourlyWage = (wage: number) => {
    const safe = Math.max(1000, wage);
    setHourlyWageState(safe);
    syncUserFields({ hourlyWage: safe });
  };

  const resetDemoData = () => {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
    if (!isFirebaseConfigured) {
      setCategories(DEFAULT_CATEGORIES);
      setProducts(MOCK_PRODUCTS);
    }
    setCart([]);
    setMonthlyBudgetState(DEFAULT_MONTHLY_BUDGET);
    setHourlyWageState(DEFAULT_HOURLY_WAGE);
    setSavedRecords([]);
    setPurchasedHistory([]);
    syncUserFields({
      monthlyBudget: DEFAULT_MONTHLY_BUDGET,
      hourlyWage: DEFAULT_HOURLY_WAGE,
      savedRecords: [],
      purchasedHistory: [],
    });
  };

  return (
    <AppContext.Provider
      value={{
        firebaseReady: isFirebaseConfigured,
        user,
        isAdmin,
        authLoading,
        categories,
        products,
        cart,
        monthlyBudget,
        hourlyWage,
        savedRecords,
        purchasedHistory,
        totalSavedMoney,
        totalSpentThisMonth,
        login,
        register,
        logout,
        addCategory,
        deleteCategory,
        addProduct,
        deleteProduct,
        addReview,
        addToCart,
        removeFromCart,
        skipAndSaveFomo,
        bypassCooldown,
        checkoutCart,
        setMonthlyBudget,
        setHourlyWage,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
