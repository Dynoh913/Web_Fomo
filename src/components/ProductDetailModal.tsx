import React, { useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Flame,
  MessageSquarePlus,
  ShoppingBag,
  Star,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../types';
import {
  calcMilkTeaCups,
  calcPartTimeHours,
  formatVND,
  getFomoRiskLevel,
} from '../utils/format';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='600' height='400' fill='%23f1f5f9'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%2364748b'>SoberCart Preview</text></svg>";

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const { hourlyWage, addReview } = useApp();
  const [imgSrc, setImgSrc] = useState(product.image);

  // Review form state
  const [author, setAuthor] = useState('');
  const [usageDuration, setUsageDuration] = useState('Sau 3 tháng');
  const [stillUsing, setStillUsing] = useState(true);
  const [isFomoPurchase, setIsFomoPurchase] = useState(true);
  const [rating, setRating] = useState(4);
  const [comment, setComment] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const risk = getFomoRiskLevel(product.hypeScore, product.actualUsageRate);
  const partTimeHours = calcPartTimeHours(product.price, hourlyWage);
  const milkTeaCups = calcMilkTeaCups(product.price);

  const totalUses3Months = Math.max(1, product.avgUsagePerMonth * 3);
  const costPerUse3Months = product.price / totalUses3Months;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    addReview(product.id, {
      author: author.trim() || 'Sinh viên ẩn danh',
      usageDuration,
      stillUsing,
      rating,
      comment: comment.trim(),
      isFomoPurchase,
    });

    setAuthor('');
    setComment('');
    setFormSubmitted(true);
    window.setTimeout(() => setFormSubmitted(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white">
              <Flame className="h-3 w-3 text-amber-400" />
              {product.trendTag}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${risk.badgeClass}`}
            >
              {risk.label}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* Top Overview */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
            <div className="md:col-span-2">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <img
                  src={imgSrc}
                  alt={product.name}
                  onError={() => setImgSrc(FALLBACK_IMAGE)}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-3">
              <div>
                <h2
                  id="product-detail-title"
                  className="text-lg font-extrabold leading-snug text-slate-900 sm:text-xl"
                >
                  {product.name}
                </h2>

                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                  <span className="text-2xl font-extrabold text-emerald-700">
                    {formatVND(product.price)}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    ≈ {partTimeHours} giờ làm thêm ({milkTeaCups} ly trà sữa)
                  </span>
                </div>

                {/* 4 Key Metrics */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-xl bg-amber-50 p-2.5 text-center">
                    <div className="text-[11px] font-medium text-amber-800">
                      Độ Hot
                    </div>
                    <div className="mt-0.5 text-base font-extrabold text-amber-600">
                      {product.hypeScore}%
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-2.5 text-center">
                    <div className="text-[11px] font-medium text-emerald-800">
                      Dùng sau 3 tháng
                    </div>
                    <div className="mt-0.5 text-base font-extrabold text-emerald-600">
                      {product.actualUsageRate}%
                    </div>
                  </div>
                  <div className="rounded-xl bg-rose-50 p-2.5 text-center">
                    <div className="text-[11px] font-medium text-rose-800">
                      Tỷ lệ hối hận
                    </div>
                    <div className="mt-0.5 text-base font-extrabold text-rose-600">
                      {product.regretRate}%
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-100 p-2.5 text-center">
                    <div className="text-[11px] font-medium text-slate-600">
                      Dùng TB/tháng
                    </div>
                    <div className="mt-0.5 text-base font-extrabold text-slate-900">
                      {product.avgUsagePerMonth} lần
                    </div>
                  </div>
                </div>
              </div>

              {/* Cost per use box */}
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div className="text-xs leading-relaxed text-slate-700">
                  <strong className="text-slate-900">
                    Chi phí thực tế trong 3 tháng:
                  </strong>{' '}
                  Mua {formatVND(product.price)}, dùng khoảng{' '}
                  <strong>{totalUses3Months} lần</strong> ⇒{' '}
                  <span className="font-bold text-rose-600">
                    {formatVND(costPerUse3Months)} / lần dùng
                  </span>
                  .
                </div>
              </div>
            </div>
          </div>

          {/* Sober Advice Box */}
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-amber-900">
                Lời khuyên tỉnh táo
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-amber-950">
                {product.shortRealityNote}
              </p>
            </div>
          </div>

          {/* Honest Reviews List */}
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Đánh giá thực tế từ sinh viên ({product.reviews.length})
            </h3>
            <div className="mt-3 space-y-3">
              {product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {rev.author}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {rev.usageDuration}
                      </span>
                      {rev.stillUsing ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Vẫn đang dùng
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                          <XCircle className="h-3 w-3" />
                          Đã đắp chiếu
                        </span>
                      )}
                      {rev.isFomoPurchase && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                          Mua vì FOMO
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-3.5 w-3.5 ${
                            idx < rev.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Add Honest Review Form */}
          <form
            onSubmit={handleSubmitReview}
            className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MessageSquarePlus className="h-4 w-4 text-emerald-600" />
              Đóng góp đánh giá thực tế của bạn
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Tên / Trường (VD: An - UEH)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none"
              />

              <select
                value={usageDuration}
                onChange={(e) => setUsageDuration(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="Mới mua 1 tuần">Mới mua 1 tuần</option>
                <option value="Sau 1 tháng">Sau 1 tháng</option>
                <option value="Sau 3 tháng">Sau 3 tháng</option>
                <option value="Sau 6 tháng">Sau 6 tháng</option>
              </select>

              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value={5}>5 sao - Rất đáng tiền</option>
                <option value={4}>4 sao - Dùng ổn</option>
                <option value={3}>3 sao - Bình thường</option>
                <option value={2}>2 sao - Ít dùng / Hơi phí</option>
                <option value={1}>1 sao - Đắp chiếu toàn tập</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={stillUsing}
                  onChange={(e) => setStillUsing(e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                Mình vẫn đang sử dụng món này
              </label>

              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={isFomoPurchase}
                  onChange={(e) => setIsFomoPurchase(e.target.checked)}
                  className="rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                />
                Lúc mua bị cuốn theo FOMO
              </label>
            </div>

            <textarea
              rows={2}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Chia sẻ trải nghiệm thật sau khi dùng để giúp các bạn sinh viên khác tránh FOMO..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none"
            />

            <div className="flex items-center justify-between gap-2">
              {formSubmitted ? (
                <span className="text-xs font-semibold text-emerald-700">
                  Cảm ơn bạn đã chia sẻ đánh giá thực tế!
                </span>
              ) : (
                <span className="text-[11px] text-slate-500">
                  Đánh giá sẽ được lưu trên trình duyệt của bạn.
                </span>
              )}
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Gửi đánh giá
              </button>
            </div>
          </form>
        </div>

        {/* Sticky Footer */}
        <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Đóng
          </button>
          <button
            type="button"
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Thêm vào giỏ hạ nhiệt 24h
          </button>
        </div>
      </div>
    </div>
  );
};
