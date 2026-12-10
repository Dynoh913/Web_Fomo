import React from 'react';
import { PiggyBank, Receipt, Sparkles, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatVND } from '../utils/format';

export const HeroBanner: React.FC = () => {
  const { monthlyBudget, totalSpentThisMonth, totalSavedMoney, hourlyWage } =
    useApp();

  const spentPercent =
    monthlyBudget > 0
      ? Math.min(100, Math.round((totalSpentThisMonth / monthlyBudget) * 100))
      : 0;
  const remainingBudget = Math.max(0, monthlyBudget - totalSpentThisMonth);
  const isOverBudget = totalSpentThisMonth > monthlyBudget;

  return (
    <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-emerald-50/40 to-amber-50/40 p-5 shadow-sm sm:p-6">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Sparkles className="h-3.5 w-3.5" />
            Trợ lý mua sắm tỉnh táo cho sinh viên
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Đừng để clip 15 giây quyết định ví tiền cả tháng của bạn
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            So sánh ngay <strong className="text-amber-600">Độ Hot Trend</strong>{' '}
            với <strong className="text-emerald-700">Tỷ lệ dùng thật sau 3 tháng</strong>{' '}
            và quy đổi theo mức lương làm thêm{' '}
            <span className="font-semibold text-slate-800">
              {formatVND(hourlyWage)}/giờ
            </span>
            .
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:min-w-[460px]">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Wallet className="h-3.5 w-3.5 text-slate-600" />
              Ngân sách tháng
            </div>
            <div className="mt-1 text-base font-bold text-slate-900">
              {formatVND(monthlyBudget)}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all ${
                  isOverBudget ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${spentPercent}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              {isOverBudget
                ? 'Đã vượt ngân sách!'
                : `Còn ${formatVND(remainingBudget)}`}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Receipt className="h-3.5 w-3.5 text-amber-500" />
              Đã tiêu tháng này
            </div>
            <div
              className={`mt-1 text-base font-bold ${
                isOverBudget ? 'text-rose-600' : 'text-slate-900'
              }`}
            >
              {formatVND(totalSpentThisMonth)}
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              Chiếm {spentPercent}% ngân sách
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-600 p-3.5 text-white shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-100">
              <PiggyBank className="h-3.5 w-3.5" />
              Đã cứu khỏi FOMO
            </div>
            <div className="mt-1 text-base font-extrabold">
              {formatVND(totalSavedMoney)}
            </div>
            <p className="mt-2 text-[11px] text-emerald-100">
              Tiền giữ lại được trong ví
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
