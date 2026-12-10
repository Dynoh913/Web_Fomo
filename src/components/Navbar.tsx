import React from 'react';
import {
  Flame,
  LogIn,
  LogOut,
  PiggyBank,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatVND } from '../utils/format';

export type ActiveTab = 'discover' | 'savings';

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenCart: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  onOpenCart,
  onOpenAuth,
}) => {
  const { cart, totalSavedMoney, user, isAdmin, logout } = useApp();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        {/* Logo & Slogan */}
        <button
          type="button"
          onClick={() => onTabChange('discover')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              Sober<span className="text-emerald-600">Cart</span>
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">
              Mua bằng lý trí, không mua bằng FOMO
            </span>
          </div>
        </button>

        {/* Tab Switcher (Desktop) */}
        <nav className="hidden items-center gap-1 rounded-xl bg-slate-100 p-1 md:flex">
          <button
            type="button"
            onClick={() => onTabChange('discover')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              activeTab === 'discover'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Flame className="h-4 w-4 text-amber-500" />
            Khám phá Trend
          </button>
          <button
            type="button"
            onClick={() => onTabChange('savings')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              activeTab === 'savings'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PiggyBank className="h-4 w-4 text-emerald-600" />
            Góc Tiết Kiệm
          </button>
        </nav>

        {/* Right Actions: Saved Money + Auth + Cart */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onTabChange('savings')}
            title="Xem Góc Tiết Kiệm"
            className="hidden items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 lg:flex"
          >
            <PiggyBank className="h-4 w-4" />
            <span>Đã cứu: {formatVND(totalSavedMoney)}</span>
          </button>

          {user ? (
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span className="hidden max-w-[100px] truncate text-xs font-semibold text-slate-800 sm:inline">
                {user.displayName}
              </span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                  isAdmin
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {isAdmin ? 'Admin' : 'Sinh viên'}
              </span>
              <button
                type="button"
                onClick={() => void logout()}
                title="Đăng xuất"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <LogIn className="h-3.5 w-3.5 text-emerald-600" />
              <span>Đăng nhập</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Giỏ hạ nhiệt</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-amber-500 px-1.5 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Tab Switcher (Mobile) */}
      <div className="flex border-t border-slate-100 px-4 py-2 md:hidden">
        <div className="grid w-full grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => onTabChange('discover')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
              activeTab === 'discover'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            Khám phá Trend
          </button>
          <button
            type="button"
            onClick={() => onTabChange('savings')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
              activeTab === 'savings'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <PiggyBank className="h-3.5 w-3.5 text-emerald-600" />
            Góc Tiết Kiệm
          </button>
        </div>
      </div>
    </header>
  );
};
