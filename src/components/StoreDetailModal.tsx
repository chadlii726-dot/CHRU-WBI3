import { BadgeCheck, Clock, MapPin, Phone, X } from 'lucide-react';
import { Listing, Store } from '../types/marketplace';
import { ListingCard } from './ListingCard';

interface StoreDetailModalProps {
  store: Store;
  listings: Listing[];
  favorites: string[];
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
}

export function StoreDetailModal({
  store,
  listings,
  favorites,
  onClose,
  onToggleFavorite,
  onSelectListing,
}: StoreDetailModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={store.name}
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-[#E5E8EC] bg-white md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E8EC] px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${store.accentClass}`}
            >
              {store.initials}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="truncate text-lg font-bold text-[#111827]">
                  {store.name}
                </h2>
                {store.verified && (
                  <BadgeCheck className="w-4 h-4 shrink-0 text-[#047857]" />
                )}
              </div>
              <p className="truncate text-xs text-[#525B68]">{store.specialty}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة المتجر"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E8EC] text-[#525B68] hover:bg-[#F5F7F9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 md:p-6 space-y-6">
          <p className="text-[15px] leading-relaxed text-[#374151]">
            {store.description}
          </p>

          <div className="grid grid-cols-1 gap-3 border-y border-[#F0F2F5] py-4 sm:grid-cols-3 text-xs text-[#525B68]">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 text-[#047857] mt-0.5" />
              <span>{store.address}</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 shrink-0 text-[#047857] mt-0.5" />
              <span>{store.hours}</span>
            </div>
            <a
              href={`tel:${store.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 font-semibold text-[#047857] hover:underline"
              dir="ltr"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">{store.phone}</span>
            </a>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#111827] mb-4 tabular-nums">
              إعلانات المتجر النشطة ({listings.length})
            </h3>
            {listings.length === 0 ? (
              <p className="rounded-xl border border-[#E5E8EC] bg-[#F8FAFB] py-8 text-center text-sm text-[#525B68]">
                لا توجد إعلانات نشطة لهذا المتجر حالياً.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {listings.map((item) => (
                  <ListingCard
                    key={item.id}
                    listing={item}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={onToggleFavorite}
                    onSelect={(selected) => {
                      onClose();
                      onSelectListing(selected);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
