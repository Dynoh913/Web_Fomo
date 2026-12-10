import React, { useState } from 'react';
import { CheckSquare, PiggyBank, ShieldAlert, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { CartItem } from '../types';
import { calcPartTimeHours, formatVND } from '../utils/format';

interface RealityCheckModalProps {
  items: CartItem[];
  onClose: () => void;
  onNotify: (message: string) => void;
}

const CHECKLIST_QUESTIONS = [
  'Mình đã kiểm tra tỷ lệ sử dụng thực tế và chấp nhận rủi ro nếu món này nhanh chán?',
  'Mình mua vì thực sự cần dùng trong 30 ngày tới, không phải chỉ vì thấy mọi người đang khoe?',
  'Khoản tiền này không làm ảnh hưởng đến tiền ăn/tiền trọ cuối tháng?',
];

export const RealityCheckModal: React.FC<RealityCheckModalProps> = ({
  items,
  onClose,
  onNotify,
}) => {
  const { hourlyWage, skipAndSaveFomo, checkoutCart } = useApp();
  const [checked, setChecked] = useState<boolean[]>([false, false, false]);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalHours = calcPartTimeHours(totalAmount, hourlyWage);
  const allChecked = checked.every(Boolean);

  const toggleIndex = (idx: number) => {
    setChecked((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  const handleSaveInstead = () => {
    items.forEach((item) => {
      skipAndSaveFomo(item.product.id);
    });
    onNotify(
      `Quá tỉnh táo! Đã cất ${formatVND(totalAmount)} vào Quỹ Tiết Kiệm Chống FOMO.`
    );
    onClose();
  };

  const handleConfirmPurchase = () => {
    if (!allChecked) return;
    checkoutCart(items.map((item) => item.product.id));
    onNotify(
      `Đã xác nhận mua ${items.length} món (${formatVND(totalAmount)}). Hãy sử dụng thật hiệu quả nhé!`
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reality-check-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-amber-50 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <h2
              id="reality-check-title"
              className="text-base font-extrabold text-slate-900"
            >
              Bài kiểm tra "Tỉnh táo" trước khi chốt đơn
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg p-1 text-slate-400 hover:bg-amber-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700">
            Bạn sắp chi{' '}
            <strong className="text-sm text-rose-600">
              {formatVND(totalAmount)}
            </strong>{' '}
            (tương đương <strong>{totalHours} giờ làm thêm</strong>) cho{' '}
            <strong>{items.length}</strong> sản phẩm. Hãy tự trả lời thật lòng 3
            câu hỏi sau:
          </div>

          <div className="space-y-2.5">
            {CHECKLIST_QUESTIONS.map((question, idx) => (
              <label
                key={idx}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-xs leading-relaxed transition ${
                  checked[idx]
                    ? 'border-emerald-300 bg-emerald-50/60 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => toggleIndex(idx)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>{question}</span>
              </label>
            ))}
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleSaveInstead}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <PiggyBank className="h-4 w-4" />
              Thôi không mua nữa! Cất {formatVND(totalAmount)} tiết kiệm
            </button>

            <button
              type="button"
              disabled={!allChecked}
              onClick={handleConfirmPurchase}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <CheckSquare className="h-3.5 w-3.5" />
              {allChecked
                ? 'Tôi vẫn quyết định mua'
                : 'Tích đủ 3 câu hỏi trên để mở khóa nút mua'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
