import React, { useEffect, useState } from 'react';
import {
  Clock,
  History,
  PiggyBank,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ProductCategory } from '../types';
import { calcPartTimeHours, formatVND } from '../utils/format';

interface SavingsDashboardProps {
  onNotify: (message: string) => void;
  onBackToDiscover: () => void;
}

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  'gia-dung': 'Đồ gia dụng',
  'my-pham': 'Mỹ phẩm',
  'quan-ao': 'Quần áo',
  'phu-kien': 'Phụ kiện',
};

function formatDateVN(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export const SavingsDashboard: React.FC<SavingsDashboardProps> = ({
  onNotify,
  onBackToDiscover,
}) => {
  const {
    monthlyBudget,
    hourlyWage,
    savedRecords,
    purchasedHistory,
    totalSavedMoney,
    setMonthlyBudget,
    setHourlyWage,
    resetDemoData,
  } = useApp();

  const [budgetInput, setBudgetInput] = useState(String(monthlyBudget));
  const [wageInput, setWageInput] = useState(String(hourlyWage));

  useEffect(() => {
    setBudgetInput(String(monthlyBudget));
  }, [monthlyBudget]);

  useEffect(() => {
    setWageInput(String(hourlyWage));
  }, [hourlyWage]);

  const savedHours = calcPartTimeHours(totalSavedMoney, hourlyWage);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedBudget = Number(budgetInput);
    const parsedWage = Number(wageInput);
    if (!Number.isFinite(parsedBudget) || parsedBudget < 0) return;
    if (!Number.isFinite(parsedWage) || parsedWage < 1000) return;

    setMonthlyBudget(parsedBudget);
    setHourlyWage(parsedWage);
    onNotify('Đã cập nhật ngân sách tháng & mức lương làm thêm!');
  };

  const handleReset = () => {
    resetDemoData();
    onNotify('Đã khôi phục dữ liệu mẫu ban đầu.');
  };

  return (
    <div className="space-y-6">
      {/* 3 Big Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 p-5 text-white shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-100">
            <PiggyBank className="h-4 w-4" />
            Tổng tiền đã cứu khỏi FOMO
          </div>
          <div className="mt-2 text-2xl font-extrabold sm:text-3xl">
            {formatVND(totalSavedMoney)}
          </div>
          <p className="mt-1.5 text-xs text-emerald-100">
            Khoản tiền giữ lại được nhờ vượt qua cám dỗ chốt đơn
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Số món đã né thành công
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {savedRecords.length} món
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Những lần bạn chọn lý trí thay vì chạy theo trend
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <Clock className="h-4 w-4 text-amber-500" />
            Giờ làm thêm đã tiết kiệm
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {savedHours} giờ
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Tính theo mức lương {formatVND(hourlyWage)}/giờ của bạn
          </p>
        </div>
      </section>

      {/* Settings + History Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Personal Student Settings */}
        <form
          onSubmit={handleSaveSettings}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2"
        >
          <div className="flex items-center gap-2">
            <Settings className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-extrabold text-slate-900">
              Cài đặt sinh viên
            </h2>
          </div>

          <div>
            <label
              htmlFor="monthly-budget"
              className="block text-xs font-semibold text-slate-700"
            >
              Ngân sách mua sắm / tháng (VNĐ)
            </label>
            <input
              id="monthly-budget"
              type="number"
              min={0}
              step={50000}
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hourly-wage"
              className="block text-xs font-semibold text-slate-700"
            >
              Mức lương làm thêm / giờ (VNĐ)
            </label>
            <input
              id="hourly-wage"
              type="number"
              min={1000}
              step={1000}
              value={wageInput}
              onChange={(e) => setWageInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Dùng để quy đổi giá sản phẩm sang số giờ đi làm thêm.
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Save className="h-3.5 w-3.5" />
              Lưu cài đặt
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset dữ liệu mẫu
            </button>
          </div>
        </form>

        {/* Saved FOMO History */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-extrabold text-slate-900">
                Lịch sử "Né FOMO thành công"
              </h2>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
              {savedRecords.length} lần
            </span>
          </div>

          {savedRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-10 text-center">
              <ShoppingBag className="h-8 w-8 text-slate-400" />
              <p className="mt-2 text-xs font-semibold text-slate-700">
                Chưa có món nào được ghi nhận vào quỹ tiết kiệm
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Hãy thử thêm món hot trend vào Giỏ hạ nhiệt rồi bấm "Tỉnh táo
                rồi - Bỏ qua & Tiết kiệm".
              </p>
              <button
                type="button"
                onClick={onBackToDiscover}
                className="mt-3 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Khám phá Trend ngay
              </button>
            </div>
          ) : (
            <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
              {savedRecords.map((rec) => (
                <div
                  key={rec.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-slate-900">
                      {rec.productName}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                      <span>{CATEGORY_LABELS[rec.category]}</span>
                      <span>•</span>
                      <span>{formatDateVN(rec.date)}</span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
                    +{formatVND(rec.amountSaved)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {purchasedHistory.length > 0 && (
            <div className="border-t border-slate-100 pt-3">
              <h3 className="text-xs font-bold text-slate-600">
                Đã quyết định mua ({purchasedHistory.length} đơn)
              </h3>
              <div className="mt-2 space-y-1.5">
                {purchasedHistory.slice(0, 4).map((buy) => (
                  <div
                    key={buy.id}
                    className="flex items-center justify-between text-xs text-slate-600"
                  >
                    <span className="truncate pr-2">
                      {buy.productName} (x{buy.quantity})
                    </span>
                    <span className="shrink-0 font-semibold text-slate-800">
                      -{formatVND(buy.amountSpent)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
