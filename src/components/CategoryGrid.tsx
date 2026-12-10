import React, { useState } from 'react';
import {
  ChevronRight,
  FolderPlus,
  LayoutGrid,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { CategoryItem } from '../types';
import { getFomoRiskLevel } from '../utils/format';

interface CategoryGridProps {
  onSelectCategory: (categoryId: string) => void;
  onNotify: (message: string) => void;
}

const PRESET_ICONS = ['💄', '👕', '🍳', '📚', '🧋', '🎧', '💻', '🎒', '🧸', '⚽'];

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  onSelectCategory,
  onNotify,
}) => {
  const { categories, products, isAdmin, addCategory, deleteCategory } =
    useApp();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('📦');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    try {
      const created = await addCategory(name, icon, description);
      onNotify(`Đã tạo danh mục "${created.name}"`);
      setName('');
      setIcon('📦');
      setDescription('');
      setShowCreateForm(false);
    } catch {
      onNotify('Không thể tạo danh mục. Kiểm tra quyền Admin hoặc kết nối.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (
    e: React.MouseEvent,
    cat: CategoryItem,
    count: number
  ) => {
    e.stopPropagation();
    if (count > 0) {
      onNotify(
        `Danh mục "${cat.name}" đang có ${count} sản phẩm. Hãy xóa hoặc chuyển sản phẩm trước.`
      );
      return;
    }
    try {
      await deleteCategory(cat.id);
      onNotify(`Đã xóa danh mục "${cat.name}"`);
    } catch {
      onNotify('Không thể xóa danh mục.');
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <LayoutGrid className="h-5 w-5 text-emerald-600" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
              Khám phá theo Danh mục riêng
            </h2>
            <p className="text-xs text-slate-500">
              Chọn một danh mục bên dưới để xem danh sách sản phẩm, giá và đánh
              giá thực tế
            </p>
          </div>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setShowCreateForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
          >
            <FolderPlus className="h-4 w-4 text-emerald-400" />
            Tạo danh mục mới
          </button>
        )}
      </div>

      {/* Admin Create Category Form */}
      {isAdmin && showCreateForm && (
        <form
          onSubmit={handleCreateCategory}
          className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wide text-emerald-800">
              Thêm danh mục mới (Admin)
            </span>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên danh mục (VD: Đồ decor)"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:outline-none"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả ngắn (tùy chọn)"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none sm:col-span-2"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-slate-600">Icon:</span>
              {PRESET_ICONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setIcon(emoji)}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg text-sm transition ${
                    icon === emoji
                      ? 'bg-emerald-600 ring-2 ring-emerald-300'
                      : 'bg-white hover:bg-slate-100'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50"
            >
              <Plus className="h-3.5 w-3.5" />
              {saving ? 'Đang lưu...' : 'Lưu danh mục'}
            </button>
          </div>
        </form>
      )}

      {/* Category Cards Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((cat) => {
          const catProducts = products.filter((p) => p.category === cat.id);
          const fomoCount = catProducts.filter(
            (p) => getFomoRiskLevel(p.hypeScore, p.actualUsageRate).level === 'high'
          ).length;

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCategory(cat.id);
                }
              }}
              className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
            >
              {isAdmin && (
                <button
                  type="button"
                  onClick={(e) => handleDelete(e, cat, catProducts.length)}
                  title="Xóa danh mục"
                  className="absolute right-2 top-2 rounded-lg p-1 text-slate-300 opacity-0 transition hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}

              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xl">
                  {cat.icon}
                </div>
                <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 group-hover:text-emerald-700">
                  {cat.name}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                  {cat.description}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
                <span className="font-semibold text-slate-700">
                  {catProducts.length} sản phẩm
                </span>
                {fomoCount > 0 ? (
                  <span className="rounded-full bg-rose-50 px-1.5 py-0.5 font-bold text-rose-600">
                    {fomoCount} FOMO
                  </span>
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
