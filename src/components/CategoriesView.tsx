import { useState } from 'react';
import { CATEGORIES } from '../data/marketplaceSeed';
import { CategoryId, Listing, ListingType } from '../types/marketplace';
import { CategoryIcon } from './CategoryIcon';
import { ListingCard } from './ListingCard';

interface CategoriesViewProps {
  listings: Listing[];
  favorites: string[];
  selectedCategory: CategoryId | 'all';
  selectedWilaya: string;
  onSelectCategory: (id: CategoryId | 'all') => void;
  onToggleFavorite: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
}

export function CategoriesView({
  listings,
  favorites,
  selectedCategory,
  selectedWilaya,
  onSelectCategory,
  onToggleFavorite,
  onSelectListing,
}: CategoriesViewProps) {
  const [typeFilter, setTypeFilter] = useState<ListingType | 'all'>('all');

  const countForCategory = (catId: CategoryId) =>
    listings.filter((item) => item.category === catId).length;

  const filtered = listings.filter((item) => {
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchType = typeFilter === 'all' || item.type === typeFilter;
    return matchCat && matchType;
  });

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'جميع الأقسام'
      : CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? '';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827] md:text-3xl">
            تصفح التصنيفات
          </h1>
          <p className="mt-1.5 text-sm text-[#525B68]">
            اختر القسم المناسب لاستكشاف الإعلانات وعروض المقايضة وطلبات البحث
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#EAECEF] p-1">
          {(
            [
              { id: 'all', label: 'الكل' },
              { id: 'sale', label: 'للبيع' },
              { id: 'barter', label: 'مقايضة' },
              { id: 'wanted', label: 'طلبات' },
            ] as { id: ListingType | 'all'; label: string }[]
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setTypeFilter(btn.id)}
              className={`h-[36px] rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                typeFilter === btn.id
                  ? 'bg-white text-[#111827]'
                  : 'text-[#525B68] hover:text-[#111827]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tiles Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-4">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-right transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'border-[#047857] bg-[#ECFDF5]'
              : 'border-[#E5E8EC] bg-white hover:border-[#CBD2D9]'
          }`}
        >
          <div className="text-sm font-bold text-[#111827]">جميع التصنيفات</div>
          <div className="text-xs text-[#525B68] tabular-nums">
            {listings.length} إعلان متاح
          </div>
        </button>

        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className={`flex flex-col items-start gap-2.5 rounded-xl border p-4 text-right transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#047857] bg-[#ECFDF5]'
                  : 'border-[#E5E8EC] bg-white hover:border-[#CBD2D9]'
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${category.accentBg} ${category.accentText}`}
              >
                <CategoryIcon id={category.id} className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#111827]">
                  {category.name}
                </div>
                <div className="mt-0.5 text-xs text-[#525B68] line-clamp-1">
                  {category.description}
                </div>
                <div className="mt-1.5 text-xs font-medium text-[#047857] tabular-nums">
                  {countForCategory(category.id)} إعلان
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Filtered Listings */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#111827]">
            {activeCategoryName}
            <span className="mr-2 text-sm font-normal text-[#525B68] tabular-nums">
              ({filtered.length})
            </span>
          </h2>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#E5E8EC] bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#111827]">
              لا توجد إعلانات مطابقة داخل هذا التصنيف حالياً.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                setTypeFilter('all');
              }}
              className="mt-3 text-sm font-semibold text-[#047857] hover:underline cursor-pointer"
            >
              عرض جميع الإعلانات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {filtered.map((item) => (
              <ListingCard
                key={item.id}
                listing={item}
                isFavorite={favorites.includes(item.id)}
                isNearbyMatch={Boolean(selectedWilaya && item.wilayaCode === selectedWilaya)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectListing}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
