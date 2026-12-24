import { ArrowLeftRight, MapPin } from 'lucide-react';
import { Listing } from '../types/marketplace';
import { ProductVisual } from './ProductVisual';

interface BarterSectionCardProps {
  listing: Listing;
  onSelect: (listing: Listing) => void;
}

export function BarterSectionCard({ listing, onSelect }: BarterSectionCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E8EC] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CBD2D9]">
      <div className="flex items-start gap-4 p-4">
        <button
          type="button"
          onClick={() => onSelect(listing)}
          className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E5E8EC] bg-[#F1F3F5] cursor-pointer"
          aria-label={`عرض ${listing.title}`}
        >
          <ProductVisual
            src={listing.image}
            alt={listing.title}
            category={listing.category}
            className="h-full w-full"
          />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs text-[#525B68] mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#64748B]" />
            <span className="truncate">
              {listing.commune}، {listing.wilayaName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{listing.createdLabel}</span>
          </div>
          <button
            type="button"
            onClick={() => onSelect(listing)}
            className="text-right cursor-pointer"
          >
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#111827] hover:text-[#047857]">
              {listing.title}
            </h3>
          </button>
        </div>
      </div>

      <div className="mx-4 rounded-lg bg-[#F8FAFB] border border-[#EDF0F3] p-3 text-xs space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#525B68] shrink-0">يعرض:</span>
          <span className="font-semibold text-[#111827] truncate">
            {listing.barterOffer}
          </span>
        </div>
        <div className="flex items-center justify-center text-[#B45309]">
          <ArrowLeftRight className="w-3.5 h-3.5" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#B45309] font-medium shrink-0">مقابل:</span>
          <span className="font-semibold text-[#92400E] truncate">
            {listing.barterWanted}
          </span>
        </div>
      </div>

      <div className="mt-auto p-4 pt-3 flex items-center justify-between gap-2">
        <span className="text-xs text-[#525B68] truncate">{listing.sellerName}</span>
        <button
          type="button"
          onClick={() => onSelect(listing)}
          className="h-[36px] rounded-lg border border-[#D8DCE2] bg-white px-3.5 text-xs font-semibold text-[#111827] hover:border-[#047857] hover:text-[#047857] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          اقترح مقايضة
        </button>
      </div>
    </article>
  );
}
