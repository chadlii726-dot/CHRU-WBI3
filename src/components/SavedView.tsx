import { useState } from 'react';
import { ArrowLeftRight, Bookmark, Plus, Trash2 } from 'lucide-react';
import { BarterProposal, Listing } from '../types/marketplace';
import { ListingCard } from './ListingCard';

interface SavedViewProps {
  listings: Listing[];
  favorites: string[];
  barterProposals: BarterProposal[];
  onToggleFavorite: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onDeleteListing: (id: string) => void;
  onOpenAdd: () => void;
}

type SavedSubTab = 'favorites' | 'mine' | 'proposals';

export function SavedView({
  listings,
  favorites,
  barterProposals,
  onToggleFavorite,
  onSelectListing,
  onDeleteListing,
  onOpenAdd,
}: SavedViewProps) {
  const [subTab, setSubTab] = useState<SavedSubTab>('favorites');

  const favoriteListings = listings.filter((l) => favorites.includes(l.id));
  const myListings = listings.filter((l) => l.isUserCreated);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827] md:text-3xl">
            المحفوظات وإعلاناتي
          </h1>
          <p className="mt-1.5 text-sm text-[#525B68]">
            كل ما حفظته أو نشرته يُخزن محلياً على جهازك لسهولة الرجوع إليه.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAdd}
          className="inline-flex h-[42px] items-center gap-2 rounded-lg bg-[#047857] px-4 text-sm font-semibold text-white hover:bg-[#065F46] cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>نشر إعلان جديد</span>
        </button>
      </div>

      <div className="flex w-full max-w-md items-center gap-1 rounded-xl bg-[#EAECEF] p-1">
        {(
          [
            { id: 'favorites', label: `المفضلة (${favoriteListings.length})` },
            { id: 'mine', label: `إعلاناتي (${myListings.length})` },
            { id: 'proposals', label: `عروض المقايضة (${barterProposals.length})` },
          ] as { id: SavedSubTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`h-[38px] flex-1 rounded-lg px-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
              subTab === tab.id
                ? 'bg-white text-[#111827]'
                : 'text-[#525B68] hover:text-[#111827]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'favorites' && (
        favoriteListings.length === 0 ? (
          <div className="rounded-xl border border-[#E5E8EC] bg-white px-6 py-14 text-center">
            <Bookmark className="mx-auto mb-3 h-8 w-8 text-[#94A3B8]" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-[#111827]">
              قائمة المفضلة فارغة حالياً
            </p>
            <p className="mt-1 text-xs text-[#525B68]">
              اضغط على أيقونة القلب في أي إعلان لحفظه هنا والرجوع إليه لاحقاً.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {favoriteListings.map((item) => (
              <ListingCard
                key={item.id}
                listing={item}
                isFavorite
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectListing}
              />
            ))}
          </div>
        )
      )}

      {subTab === 'mine' && (
        myListings.length === 0 ? (
          <div className="rounded-xl border border-[#E5E8EC] bg-white px-6 py-14 text-center">
            <p className="text-sm font-semibold text-[#111827]">
              لم تقم بنشر أي إعلان بعد
            </p>
            <button
              type="button"
              onClick={onOpenAdd}
              className="mt-3 inline-flex h-[40px] items-center gap-1.5 rounded-lg bg-[#047857] px-4 text-xs font-semibold text-white hover:bg-[#065F46] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>أضف أول إعلان لك</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {myListings.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <ListingCard
                  listing={item}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelect={onSelectListing}
                />
                <button
                  type="button"
                  onClick={() => onDeleteListing(item.id)}
                  className="inline-flex h-[36px] items-center justify-center gap-1.5 rounded-lg border border-[#FECACA] bg-white text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>حذف الإعلان</span>
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {subTab === 'proposals' && (
        barterProposals.length === 0 ? (
          <div className="rounded-xl border border-[#E5E8EC] bg-white px-6 py-14 text-center">
            <ArrowLeftRight className="mx-auto mb-3 h-8 w-8 text-[#94A3B8]" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-[#111827]">
              لا توجد عروض مقايضة مرسلة بعد
            </p>
            <p className="mt-1 text-xs text-[#525B68]">
              يمكنك إرسال عرض مقايضة من داخل أي إعلان في قسم المقايضة.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {barterProposals.map((proposal) => (
              <div
                key={proposal.id}
                className="rounded-xl border border-[#E5E8EC] bg-white p-5 space-y-2.5"
              >
                <div className="text-xs text-[#525B68]">
                  بخصوص: <span className="font-semibold text-[#111827]">{proposal.listingTitle}</span>
                </div>
                <div className="text-sm font-bold text-[#047857]">
                  العرض المقترح: {proposal.offeredItem}
                </div>
                {proposal.cashDiff && (
                  <div className="text-xs text-[#374151]">
                    فارق السعر: {proposal.cashDiff}
                  </div>
                )}
                {proposal.message && (
                  <p className="text-xs leading-relaxed text-[#525B68]">
                    {proposal.message}
                  </p>
                )}
                <div className="border-t border-[#F0F2F5] pt-2.5 flex items-center justify-between text-xs text-[#525B68]">
                  <span>{proposal.contactName}</span>
                  <span dir="ltr" className="tabular-nums font-medium text-[#111827]">
                    {proposal.contactPhone}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
