import { MapPin, PhoneCall } from 'lucide-react';
import { formatDZD } from '../data/algeriaLocations';
import { CATEGORIES } from '../data/marketplaceSeed';
import { Listing } from '../types/marketplace';

interface RequestCardProps {
  listing: Listing;
  onSelect: (listing: Listing) => void;
}

export function RequestCard({ listing, onSelect }: RequestCardProps) {
  const categoryName = CATEGORIES.find((c) => c.id === listing.category)?.name ?? '';

  return (
    <article className="flex h-full flex-col rounded-xl border border-[#E5E8EC] bg-white p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CBD2D9]">
      <div className="mb-2 flex items-center gap-1.5 text-xs text-[#525B68]">
        <span>{categoryName}</span>
        <span aria-hidden="true">·</span>
        <span>{listing.createdLabel}</span>
      </div>

      <button
        type="button"
        onClick={() => onSelect(listing)}
        className="text-right cursor-pointer"
      >
        <h3 className="text-[15px] font-bold leading-snug text-[#111827] hover:text-[#047857] line-clamp-2">
          {listing.title}
        </h3>
      </button>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#525B68]">
        {listing.description}
      </p>

      <div className="mt-auto pt-4 border-t border-[#F0F2F5] space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs text-[#525B68]">الميزانية القصوى</span>
          <span className="text-[15px] font-bold text-[#111827] tabular-nums whitespace-nowrap">
            {listing.maxBudget ? formatDZD(listing.maxBudget) : 'حسب الاتفاق'}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs text-[#525B68] truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#64748B]" />
            <span className="truncate">
              {listing.commune}، {listing.wilayaName}
            </span>
          </span>
          <button
            type="button"
            onClick={() => onSelect(listing)}
            className="inline-flex h-[34px] items-center gap-1.5 rounded-lg bg-[#ECFDF5] px-3 text-xs font-semibold text-[#047857] hover:bg-[#D1FAE5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>لدي هذا المنتج</span>
          </button>
        </div>
      </div>
    </article>
  );
}
