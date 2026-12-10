import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  Flame,
  ShieldAlert,
  ShoppingBag,
  Star,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../types';
import {
  calcAverageRating,
  calcPartTimeHours,
  formatVND,
  getFomoRiskLevel,
} from '../utils/format';

interface ProductCardProps {
  product: Product;
  onViewDetail: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onDeleteProduct?: (product: Product) => void;
}

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='600' height='400' fill='%23f1f5f9'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%2364748b'>SoberCart Preview</text></svg>";

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetail,
  onAddToCart,
  onDeleteProduct,
}) => {
  const { hourlyWage, cart, isAdmin } = useApp();
  const [imgSrc, setImgSrc] = useState(product.image);

  const risk = getFomoRiskLevel(product.hypeScore, product.actualUsageRate);
  const partTimeHours = calcPartTimeHours(product.price, hourlyWage);
  const inCartItem = cart.find((item) => item.product.id === product.id);
  const { avg: avgRating, count: reviewCount } = calcAverageRating(
    product.reviews
  );

  const usageBarColor =
    product.actualUsageRate >= 70
      ? 'bg-emerald-500'
      : product.actualUsageRate >= 45
        ? 'bg-amber-500'
        : 'bg-rose-500';

  const RiskIcon =
    risk.level === 'high'
      ? ShieldAlert
      : risk.level === 'medium'
        ? AlertTriangle
        : CheckCircle2;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Image + Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={imgSrc}
          alt={product.name}
          onError={() => setImgSrc(FALLBACK_IMAGE)}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {/* Trend Tag */}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          <Flame className="h-3 w-3 text-amber-400" />
          {product.trendTag}
        </span>

        {/* FOMO Risk Badge */}
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold shadow-sm ${risk.badgeClass}`}
        >
          <RiskIcon className="h-3 w-3" />
          {risk.label}
        </span>

        {isAdmin && onDeleteProduct && (
          <button
            type="button"
            onClick={() => onDeleteProduct(product)}
            title="Xóa sản phẩm (Admin)"
            className="absolute bottom-2.5 right-2.5 rounded-lg bg-white/90 p-1.5 text-rose-600 shadow-sm transition hover:bg-rose-600 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 min-h-[2.75rem] text-sm font-bold leading-snug text-slate-900">
          {product.name}
        </h3>

        {/* Price + Part-time hours */}
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <span className="text-lg font-extrabold text-slate-900">
            {formatVND(product.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Clock className="h-3.5 w-3.5 text-amber-500" />~ {partTimeHours} giờ
            làm thêm
          </span>
        </div>

        {/* Rating & Review Summary right below Price */}
        <div className="mt-1.5 flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-bold text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {reviewCount > 0 ? avgRating : 'Chưa có'}
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500">
            {reviewCount > 0
              ? `${reviewCount} đánh giá thực tế`
              : 'Chưa có đánh giá'}
          </span>
        </div>

        {/* 2 Comparison Progress Bars */}
        <div className="mt-3 space-y-2.5 rounded-xl bg-slate-50 p-3">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">Độ Hot Trend</span>
              <span className="font-bold text-amber-600">
                {product.hypeScore}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all"
                style={{ width: `${product.hypeScore}%` }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">
                Dùng thật sau 3 tháng
              </span>
              <span className={`font-bold ${risk.textClass}`}>
                {product.actualUsageRate}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all ${usageBarColor}`}
                style={{ width: `${product.actualUsageRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Short Reality Note */}
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {product.shortRealityNote}
        </p>

        {/* Action Buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <button
            type="button"
            onClick={() => onViewDetail(product)}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Eye className="h-3.5 w-3.5" />
            Xem thực tế
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {inCartItem ? `Trong giỏ (${inCartItem.quantity})` : 'Giỏ hạ nhiệt'}
          </button>
        </div>
      </div>
    </article>
  );
};
