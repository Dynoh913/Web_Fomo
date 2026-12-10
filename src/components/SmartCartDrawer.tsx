import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  FastForward,
  Lock,
  PiggyBank,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { CartItem } from '../types';
import {
  calcMilkTeaCups,
  calcPartTimeHours,
  formatVND,
} from '../utils/format';

const COOLDOWN_MS = 24 * 60 * 60 * 1000;

interface SmartCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToRealityCheck: (unlockedItems: CartItem[]) => void;
  onNotify: (message: string) => void;
}

function formatRemainingTime(ms: number): string {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.floor(clamped / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export const SmartCartDrawer: React.FC<SmartCartDrawerProps> = ({
  isOpen,
  onClose,
  onProceedToRealityCheck,
  onNotify,
}) => {
  const {
    cart,
    monthlyBudget,
    totalSpentThisMonth,
    hourlyWage,
    removeFromCart,
    skipAndSaveFomo,
    bypassCooldown,
  } = useApp();

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!isOpen) return;
    setNow(Date.now());
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const lowUsageItems = cart.filter(
    (item) => item.product.actualUsageRate < 50
  );
  const exceedsBudget = totalSpentThisMonth + cartTotal > monthlyBudget;

  const unlockedItems = cart.filter(
    (item) =>
      item.cooldownBypassed || now - item.addedAt >= COOLDOWN_MS
  );

  const handleSkipFomo = (productId: string) => {
    const record = skipAndSaveFomo(productId);
    if (record) {
      onNotify(
        `Tuyệt vời! Bạn vừa cứu được ${formatVND(record.amountSaved)} khỏi FOMO!`
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng hạ nhiệt 24h"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Giỏ Hạ Nhiệt 24h
              </h2>
              <p className="text-xs text-slate-500">
                Chờ 24h để chắc chắn bạn không mua vì FOMO
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Overall Warnings */}
          {cart.length > 0 && (exceedsBudget || lowUsageItems.length > 0) && (
            <div className="space-y-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800">
              <div className="flex items-center gap-1.5 font-bold text-rose-900">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                Cảnh báo từ SoberCart
              </div>
              {exceedsBudget && (
                <p>
                  • Tổng giỏ hàng ({formatVND(cartTotal)}) cộng với phần đã tiêu
                  sẽ <strong>vượt ngân sách tháng</strong> (
                  {formatVND(monthlyBudget)}).
                </p>
              )}
              {lowUsageItems.length > 0 && (
                <p>
                  • Có <strong>{lowUsageItems.length} món</strong> trong giỏ có
                  tỷ lệ sử dụng thật sau 3 tháng dưới 50% (rất dễ đắp chiếu).
                </p>
              )}
            </div>
          )}

          {/* Empty State */}
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                Giỏ hàng đang trống tinh tươm
              </h3>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Chưa có món đồ nào làm bạn xao nhãng. Hãy xem kỹ tỷ lệ dùng thật
                trước khi thêm vào giỏ nhé!
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {cart.map((item) => {
                const itemTotal = item.product.price * item.quantity;
                const remainingMs = Math.max(
                  0,
                  item.addedAt + COOLDOWN_MS - now
                );
                const isUnlocked = item.cooldownBypassed || remainingMs === 0;
                const partTimeHours = calcPartTimeHours(itemTotal, hourlyWage);
                const milkTeaCups = calcMilkTeaCups(itemTotal);

                return (
                  <div
                    key={item.product.id}
                    className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm"
                  >
                    <div className="flex gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        onError={(e) => {
                          e.currentTarget.src =
                            "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><rect width='120' height='120' fill='%23f1f5f9'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='12' fill='%2364748b'>SoberCart</text></svg>";
                        }}
                        className="h-16 w-16 shrink-0 rounded-xl bg-slate-100 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 text-xs font-bold text-slate-900">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            title="Xóa khỏi giỏ"
                            className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-sm font-extrabold text-slate-900">
                            {formatVND(itemTotal)}
                          </span>
                          {item.quantity > 1 && (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                              x{item.quantity}
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Tương đương {partTimeHours} giờ làm thêm /{' '}
                          {milkTeaCups} ly trà sữa
                        </p>
                      </div>
                    </div>

                    {/* Cooling-off Status */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2">
                      {isUnlocked ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <Unlock className="h-3.5 w-3.5" />
                          Đã hết 24h hạ nhiệt — Có thể kiểm tra chốt đơn
                        </span>
                      ) : (
                        <>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                            <Lock className="h-3.5 w-3.5" />
                            <Clock className="h-3.5 w-3.5" />
                            Còn {formatRemainingTime(remainingMs)}
                          </span>
                          <button
                            type="button"
                            onClick={() => bypassCooldown(item.product.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-800 transition hover:bg-amber-200"
                          >
                            <FastForward className="h-3 w-3" />
                            Tua nhanh 24h (Demo)
                          </button>
                        </>
                      )}
                    </div>

                    {/* Skip & Save FOMO Button */}
                    <button
                      type="button"
                      onClick={() => handleSkipFomo(item.product.id)}
                      className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                      <PiggyBank className="h-3.5 w-3.5" />
                      Tỉnh táo rồi - Bỏ qua & Tiết kiệm {formatVND(itemTotal)}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="space-y-3 border-t border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-600">
                Tổng tạm tính ({cart.length} món):
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {formatVND(cartTotal)}
              </span>
            </div>

            <button
              type="button"
              disabled={unlockedItems.length === 0}
              onClick={() => onProceedToRealityCheck(unlockedItems)}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
            >
              {unlockedItems.length > 0
                ? `Tiếp tục kiểm tra trước khi mua (${unlockedItems.length} món đã mở khóa)`
                : 'Đang khóa hạ nhiệt 24h (bấm Tua nhanh để test)'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
