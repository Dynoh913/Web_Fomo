import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Plus, SearchX } from 'lucide-react';
import { AddProductModal } from './components/AddProductModal';
import { AuthModal } from './components/AuthModal';
import { CategoryGrid } from './components/CategoryGrid';
import { FilterBar, type SortOption } from './components/FilterBar';
import { HeroBanner } from './components/HeroBanner';
import { Navbar, type ActiveTab } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { RealityCheckModal } from './components/RealityCheckModal';
import { SavingsDashboard } from './components/SavingsDashboard';
import { SmartCartDrawer } from './components/SmartCartDrawer';
import { AppProvider, useApp } from './context/AppContext';
import type { CartItem, Category, Product } from './types';

const SoberCartApp: React.FC = () => {
  const { categories, products, isAdmin, addToCart, deleteProduct } = useApp();

  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [sortBy, setSortBy] = useState<SortOption>('hype');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [realityCheckItems, setRealityCheckItems] = useState<CartItem[] | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? null,
    [products, selectedProductId]
  );

  const activeCategoryObj = useMemo(
    () => categories.find((c) => c.id === selectedCategory) ?? null,
    [categories, selectedCategory]
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.trendTag.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'usage':
          return b.actualUsageRate - a.actualUsageRate;
        case 'regret':
          return b.regretRate - a.regretRate;
        case 'price-asc':
          return a.price - b.price;
        case 'hype':
        default:
          return b.hypeScore - a.hypeScore;
      }
    });
  }, [products, searchQuery, selectedCategory, sortBy]);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    showToast(`Đã thêm "${product.name}" vào Giỏ hạ nhiệt 24h`);
  };

  const handleDeleteProduct = async (product: Product) => {
    try {
      await deleteProduct(product.id);
      showToast(`Đã xóa sản phẩm "${product.name}"`);
    } catch {
      showToast('Không thể xóa sản phẩm.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        <HeroBanner />

        {activeTab === 'discover' ? (
          <>
            {selectedCategory === 'all' ? (
              <CategoryGrid
                onSelectCategory={(catId) => setSelectedCategory(catId)}
                onNotify={showToast}
              />
            ) : (
              activeCategoryObj && (
                <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                      {activeCategoryObj.icon}
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory('all')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Tất cả danh mục
                      </button>
                      <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                        {activeCategoryObj.name}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {activeCategoryObj.description}
                      </p>
                    </div>
                  </div>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setIsAddProductOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                      <Plus className="h-4 w-4" />
                      Thêm sản phẩm vào {activeCategoryObj.name}
                    </button>
                  )}
                </section>
              )
            )}

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              totalResults={filteredProducts.length}
              onOpenAddProduct={() => setIsAddProductOpen(true)}
            />

            {filteredProducts.length > 0 ? (
              <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetail={(p) => setSelectedProductId(p.id)}
                    onAddToCart={handleAddToCart}
                    onDeleteProduct={handleDeleteProduct}
                  />
                ))}
              </section>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <SearchX className="h-10 w-10 text-slate-400" />
                <h2 className="mt-3 text-base font-bold text-slate-800">
                  Chưa có sản phẩm nào phù hợp
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Thử đổi từ khóa tìm kiếm hoặc quay lại tất cả danh mục nhé.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Xem tất cả danh mục
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setIsAddProductOpen(true)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Thêm sản phẩm mới
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        ) : (
          <SavingsDashboard
            onNotify={showToast}
            onBackToDiscover={() => setActiveTab('discover')}
          />
        )}
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProductId(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Smart Cart Drawer */}
      <SmartCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToRealityCheck={(items) => {
          setIsCartOpen(false);
          setRealityCheckItems(items);
        }}
        onNotify={showToast}
      />

      {/* Reality Check Modal */}
      {realityCheckItems && realityCheckItems.length > 0 && (
        <RealityCheckModal
          items={realityCheckItems}
          onClose={() => setRealityCheckItems(null)}
          onNotify={showToast}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onNotify={showToast}
      />

      {/* Add Product Modal (Admin) */}
      <AddProductModal
        isOpen={isAddProductOpen}
        defaultCategoryId={
          selectedCategory === 'all' ? undefined : selectedCategory
        }
        onClose={() => setIsAddProductOpen(false)}
        onNotify={showToast}
      />

      {/* Lightweight Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <SoberCartApp />
    </AppProvider>
  );
}

export default App;
