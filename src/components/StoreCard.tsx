import { BadgeCheck, MapPin, Phone } from 'lucide-react';
import { Store } from '../types/marketplace';

interface StoreCardProps {
  store: Store;
  listingCount: number;
  onSelect: (store: Store) => void;
}

export function StoreCard({ store, listingCount, onSelect }: StoreCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(store)}
      className="flex h-full flex-col rounded-xl border border-[#E5E8EC] bg-white p-5 text-right transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CBD2D9] cursor-pointer"
    >
      <div className="mb-4 flex items-center gap-3.5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold tracking-tight ${store.accentClass}`}
          aria-hidden="true"
        >
          {store.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="truncate text-[15px] font-bold text-[#111827]">
              {store.name}
            </h3>
            {store.verified && (
              <BadgeCheck
                className="w-4 h-4 shrink-0 text-[#047857]"
                aria-label="متجر موثوق"
              />
            )}
          </div>
          <p className="truncate text-xs text-[#525B68] mt-0.5">
            {store.specialty}
          </p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#F0F2F5] pt-3 text-xs text-[#525B68]">
        <span className="inline-flex items-center gap-1 truncate">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#64748B]" />
          <span className="truncate">
            {store.commune}، {store.wilayaName}
          </span>
        </span>
        <span className="font-semibold text-[#111827] tabular-nums whitespace-nowrap shrink-0">
          {listingCount} إعلانات
        </span>
      </div>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-[#047857] font-medium tabular-nums" dir="ltr">
        <Phone className="w-3.5 h-3.5 shrink-0" />
        <span className="ml-auto">{store.phone}</span>
      </div>
    </button>
  );
}
