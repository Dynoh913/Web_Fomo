import React, { useEffect, useState } from 'react';
import { ImagePlus, Link as LinkIcon, Plus, Star, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface AddProductModalProps {
  isOpen: boolean;
  defaultCategoryId?: string;
  onClose: () => void;
  onNotify: (message: string) => void;
}

/**
 * Resize and compress an uploaded image file to a compact JPEG DataURL
 * so it can be stored cleanly in Firestore without requiring paid Storage.
 */
async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 640;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Không thể xử lý ảnh'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => reject(new Error('File ảnh không hợp lệ'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Không thể đọc file ảnh'));
    reader.readAsDataURL(file);
  });
}

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  defaultCategoryId,
  onClose,
  onNotify,
}) => {
  const { categories, addProduct } = useApp();

  const [name, setName] = useState('');
  const [category, setCategory] = useState(
    defaultCategoryId || categories[0]?.id || 'my-pham'
  );
  const [price, setPrice] = useState('199000');
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('upload');
  const [imageUrl, setImageUrl] = useState('');
  const [trendTag, setTrendTag] = useState('Hot TikTok');
  const [hypeScore, setHypeScore] = useState(75);
  const [actualUsageRate, setActualUsageRate] = useState(70);
  const [avgUsagePerMonth, setAvgUsagePerMonth] = useState(8);
  const [shortRealityNote, setShortRealityNote] = useState('');
  const [initialRating, setInitialRating] = useState(4);
  const [initialReviewComment, setInitialReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (defaultCategoryId && defaultCategoryId !== 'all') {
      setCategory(defaultCategoryId);
    } else if (categories[0]?.id) {
      setCategory(categories[0].id);
    }
  }, [defaultCategoryId, categories, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setImageUrl(compressed);
    } catch {
      onNotify('Không thể đọc file ảnh. Hãy thử ảnh khác hoặc dán URL.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalImage =
      imageUrl.trim() ||
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

    setSubmitting(true);
    try {
      await addProduct({
        name,
        category,
        price: Number(price) || 0,
        image: finalImage,
        trendTag,
        hypeScore,
        actualUsageRate,
        avgUsagePerMonth,
        shortRealityNote,
        initialRating,
        initialReviewComment,
      });
      onNotify(`Đã thêm "${name.trim()}" vào danh mục!`);
      setName('');
      setImageUrl('');
      setShortRealityNote('');
      setInitialReviewComment('');
      onClose();
    } catch {
      onNotify('Không thể thêm sản phẩm. Kiểm tra quyền Admin hoặc kết nối.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Thêm sản phẩm mới"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ImagePlus className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-extrabold text-slate-900">
              Thêm sản phẩm mới
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-4 overflow-y-auto p-5"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Tên sản phẩm *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Son dưỡng môi có màu hot TikTok"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Danh mục *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Giá tiền (VNĐ) *
              </label>
              <input
                type="number"
                required
                min={0}
                step={1000}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Image Upload or URL */}
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">
                Ảnh sản phẩm
              </span>
              <div className="flex gap-1 rounded-lg bg-white p-0.5 shadow-sm">
                <button
                  type="button"
                  onClick={() => setImageMode('upload')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                    imageMode === 'upload'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600'
                  }`}
                >
                  <Upload className="h-3 w-3" />
                  Tải từ máy
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('url')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                    imageMode === 'url'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600'
                  }`}
                >
                  <LinkIcon className="h-3 w-3" />
                  Dán link URL
                </button>
              </div>
            </div>

            {imageMode === 'upload' ? (
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-100 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-700 hover:file:bg-emerald-200"
              />
            ) : (
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            )}

            {imageUrl && (
              <img
                src={imageUrl}
                alt="Xem trước"
                className="h-28 w-full rounded-xl border border-slate-200 object-cover"
              />
            )}
          </div>

          {/* Initial Rating & Review */}
          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">
                Đánh giá sản phẩm
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setInitialRating(star)}
                    className="p-0.5"
                    aria-label={`${star} sao`}
                  >
                    <Star
                      className={`h-4 w-4 ${
                        star <= initialRating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-1 text-xs font-bold text-slate-700">
                  {initialRating}/5
                </span>
              </div>
            </div>

            <textarea
              rows={2}
              value={initialReviewComment}
              onChange={(e) => setInitialReviewComment(e.target.value)}
              placeholder="Nhận xét thực tế về sản phẩm (hiển thị dưới giá sản phẩm)..."
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {/* FOMO & Usage Sliders */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Độ Hot Trend</span>
                <span className="text-amber-600">{hypeScore}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={hypeScore}
                onChange={(e) => setHypeScore(Number(e.target.value))}
                className="mt-1 w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Tỷ lệ dùng thật sau 3 tháng</span>
                <span className="text-emerald-600">{actualUsageRate}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={actualUsageRate}
                onChange={(e) => setActualUsageRate(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Nhãn Trend
              </label>
              <input
                type="text"
                value={trendTag}
                onChange={(e) => setTrendTag(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Số lần dùng TB / tháng
              </label>
              <input
                type="number"
                min={1}
                value={avgUsagePerMonth}
                onChange={(e) => setAvgUsagePerMonth(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Lời khuyên tỉnh táo (1 câu ngắn)
            </label>
            <input
              type="text"
              value={shortRealityNote}
              onChange={(e) => setShortRealityNote(e.target.value)}
              placeholder="VD: Dùng hàng ngày rất ổn, không sợ lỗi mốt."
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50"
            >
              <Plus className="h-3.5 w-3.5" />
              {submitting ? 'Đang lưu...' : 'Thêm sản phẩm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
