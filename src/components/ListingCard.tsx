import { ArrowLeftRight, Heart, MapPin } from 'lucide-react';
import { formatDZD } from '../data/algeriaLocations';
import { CATEGORIES } from '../data/marketplaceSeed';
import { Listing } from '../types/marketplace';
import { ProductVisual } from './ProductVisual';

interface ListingCardProps {
  listing: Listing;
  isFavorite: boolean;
  isNearbyMatch?: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (listing: Listing) => void;
}

export function ListingCard({
  listing,
  isFavorite,
  isNearbyMatch = false,
  onToggleFavorite,
  onSelect,
}: ListingCardProps) {
  const categoryName = CATEGORIES.find((c) => c.id === listing.category)?.name ?? '';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E8EC] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CBD2D9]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F3F5]">
        <button
          type="button"
          onClick={() => onSelect(listing)}
          className="block h-full w-full cursor-pointer text-right"
          aria-label={`عرض تفاصيل ${listing.title}`}
        >
          <ProductVisual
            src={listing.image}
            alt={listing.title}
            category={listing.category}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(listing.id);
          }}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
          className={`absolute top-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
            isFavorite
              ? 'border-[#047857] bg-[#047857] text-white'
              : 'border-white/70 bg-white/90 text-[#374151] hover:bg-white hover:text-[#111827]'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} strokeWidth={2} />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(listing)}
        className="flex flex-1 flex-col p-4 text-right cursor-pointer"
      >
        <div className="mb-1.5 flex items-center gap-1.5 text-xs text-[#525B68] min-w-0">
          <span className="truncate">{categoryName}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">{listing.createdLabel}</span>
          {isNearbyMatch && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-0.5 font-medium text-[#047857] whitespace-nowrap shrink-0">
                <MapPin className="w-3 h-3" />
                قريب منك
              </span>
            </>
          )}
        </div>

        <h3 className="mb-2 line-clamp-2 text-[15px] font-semibold leading-snug text-[#111827]">
          {listing.title}
        </h3>

        <div className="mt-auto pt-2.5 border-t border-[#F0F2F5]">
          {listing.type === 'sale' && listing.price !== undefined && (
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[16px] font-bold text-[#047857] tabular-nums whitespace-nowrap">
                {formatDZD(listing.price)}
              </span>
              <span className="text-xs text-[#525B68] truncate">
                {listing.commune}، {listing.wilayaName}
              </span>
            </div>
          )}

          {listing.type === 'barter' && (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">مقايضة: {listing.barterWanted}</span>
              </div>
              <div className="text-xs text-[#525B68] truncate">
                {listing.commune}، {listing.wilayaName}
              </div>
            </div>
          )}

          {listing.type === 'wanted' && (
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-bold text-[#111827] tabular-nums whitespace-nowrap">
                {listing.maxBudget ? `حتى ${formatDZD(listing.maxBudget)}` : 'حسب الاتفاق'}
              </span>
              <span className="text-xs text-[#525B68] truncate">
                {listing.commune}، {listing.wilayaName}
              </span>
            </div>
          )}
        </div>
      </button>
    </article>
  );
}
