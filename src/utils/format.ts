export type FomoRiskLevel = 'high' | 'medium' | 'safe';

export interface FomoRiskInfo {
  level: FomoRiskLevel;
  label: string;
  badgeClass: string;
  textClass: string;
  borderClass: string;
}

/**
 * Format a numeric amount in Vietnamese Dong (e.g., 350000 -> "350.000đ").
 */
export function formatVND(amount: number): string {
  const rounded = Math.round(amount);
  return `${rounded.toLocaleString('vi-VN')}đ`;
}

/**
 * Convert a product price into equivalent part-time working hours for students.
 */
export function calcPartTimeHours(
  price: number,
  hourlyRate: number = 25000
): number {
  if (hourlyRate <= 0) return 0;
  return Math.round((price / hourlyRate) * 10) / 10;
}

/**
 * Convert a product price into equivalent cups of milk tea (default 35,000đ/cup).
 */
export function calcMilkTeaCups(
  price: number,
  cupPrice: number = 35000
): number {
  if (cupPrice <= 0) return 0;
  return Math.max(1, Math.round(price / cupPrice));
}

/**
 * Calculate average star rating from product reviews.
 */
export function calcAverageRating(
  reviews: { rating: number }[]
): { avg: number; count: number } {
  if (reviews.length === 0) return { avg: 0, count: 0 };
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return {
    avg: Math.round((sum / reviews.length) * 10) / 10,
    count: reviews.length,
  };
}

/**
 * Classify FOMO risk from social hype score and actual 3-month usage rate.
 */
export function getFomoRiskLevel(hype: number, usage: number): FomoRiskInfo {
  if ((hype > 80 && usage < 50) || usage < 45) {
    return {
      level: 'high',
      label: 'Cảnh báo FOMO',
      badgeClass: 'bg-rose-100 text-rose-700 border-rose-200',
      textClass: 'text-rose-600',
      borderClass: 'border-rose-300',
    };
  }

  if (usage < 70 || (hype >= 75 && usage < 75)) {
    return {
      level: 'medium',
      label: 'Cân nhắc kỹ',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      textClass: 'text-amber-600',
      borderClass: 'border-amber-300',
    };
  }

  return {
    level: 'safe',
    label: 'Đáng tiền',
    badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    textClass: 'text-emerald-600',
    borderClass: 'border-emerald-300',
  };
}
