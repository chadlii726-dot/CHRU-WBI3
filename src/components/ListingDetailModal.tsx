import { FormEvent, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Copy,
  Heart,
  MapPin,
  Phone,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { formatDZD } from '../data/algeriaLocations';
import { CATEGORIES } from '../data/marketplaceSeed';
import { BarterProposal, Listing } from '../types/marketplace';
import { ProductVisual } from './ProductVisual';

interface ListingDetailModalProps {
  listing: Listing;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onDelete?: (id: string) => void;
  onSubmitBarterProposal: (proposal: Omit<BarterProposal, 'id' | 'createdAt'>) => void;
  onNotify: (msg: string) => void;
}

export function ListingDetailModal({
  listing,
  isFavorite,
  onClose,
  onToggleFavorite,
  onDelete,
  onSubmitBarterProposal,
  onNotify,
}: ListingDetailModalProps) {
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [showBarterForm, setShowBarterForm] = useState(false);
  const [offeredItem, setOfferedItem] = useState('');
  const [cashDiff, setCashDiff] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const categoryName = CATEGORIES.find((c) => c.id === listing.category)?.name ?? '';

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(listing.sellerPhone);
      setPhoneCopied(true);
      onNotify('تم نسخ رقم الهاتف');
      setTimeout(() => setPhoneCopied(false), 2000);
    } catch {
      onNotify(`رقم الهاتف: ${listing.sellerPhone}`);
    }
  };

  const handleShare = async () => {
    const shareText = `${listing.title} — ${listing.commune}، ${listing.wilayaName} | CHRI W BI3`;
    try {
      await navigator.clipboard.writeText(shareText);
      onNotify('تم نسخ تفاصيل الإعلان للمشاركة');
    } catch {
      onNotify('تعذّر النسخ التلقائي');
    }
  };

  const handleBarterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!offeredItem.trim() || !contactName.trim() || !contactPhone.trim()) {
      setFormError('يرجى إدخال السلعة المعروضة واسمك ورقم هاتفك.');
      return;
    }
    onSubmitBarterProposal({
      listingId: listing.id,
      listingTitle: listing.title,
      offeredItem: offeredItem.trim(),
      cashDiff: cashDiff.trim() || undefined,
      contactName: contactName.trim(),
      contactPhone: contactPhone.trim(),
      message: message.trim(),
    });
    setShowBarterForm(false);
    setOfferedItem('');
    setCashDiff('');
    setContactName('');
    setContactPhone('');
    setMessage('');
    setFormError('');
  };

  const telHref = `tel:${listing.sellerPhone.replace(/\s+/g, '')}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={listing.title}
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white md:rounded-2xl border border-[#E5E8EC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top sheet header */}
        <div className="flex items-center justify-between border-b border-[#E5E8EC] px-5 py-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#525B68]">
            <span>{categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>
              {listing.type === 'sale'
                ? 'إعلان بيع'
                : listing.type === 'barter'
                ? 'عرض مقايضة'
                : 'طلب بحث'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              aria-label="مشاركة الإعلان"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E8EC] text-[#525B68] hover:bg-[#F5F7F9] hover:text-[#111827] cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(listing.id)}
              aria-label={isFavorite ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-[#047857] bg-[#047857] text-white'
                  : 'border-[#E5E8EC] text-[#525B68] hover:bg-[#F5F7F9] hover:text-[#111827]'
              }`}
            >
              <Heart className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E8EC] text-[#525B68] hover:bg-[#F5F7F9] hover:text-[#111827] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 md:p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E5E8EC] bg-[#F1F3F5]">
                <ProductVisual
                  src={listing.image}
                  alt={listing.title}
                  category={listing.category}
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="flex flex-col md:col-span-6">
              <h2 className="text-xl font-bold leading-snug text-[#111827]">
                {listing.title}
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#525B68]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#047857]" />
                  {listing.commune}، {listing.wilayaName}
                </span>
                <span aria-hidden="true">·</span>
                <span>{listing.createdLabel}</span>
                {listing.condition && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{listing.condition}</span>
                  </>
                )}
              </div>

              <div className="mt-4 border-y border-[#F0F2F5] py-4">
                {listing.type === 'sale' && listing.price !== undefined && (
                  <div>
                    <div className="text-xs text-[#525B68] mb-1">السعر المطلوب</div>
                    <div className="text-2xl font-bold text-[#047857] tabular-nums">
                      {formatDZD(listing.price)}
                    </div>
                  </div>
                )}

                {listing.type === 'wanted' && (
                  <div>
                    <div className="text-xs text-[#525B68] mb-1">الميزانية القصوى</div>
                    <div className="text-2xl font-bold text-[#111827] tabular-nums">
                      {listing.maxBudget ? formatDZD(listing.maxBudget) : 'حسب الاتفاق'}
                    </div>
                  </div>
                )}

                {listing.type === 'barter' && (
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-start gap-2.5">
                      <span className="text-xs font-semibold text-[#525B68] w-14 shrink-0 pt-0.5">
                        يعرض:
                      </span>
                      <span className="font-semibold text-[#111827]">
                        {listing.barterOffer}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="text-xs font-semibold text-[#B45309] w-14 shrink-0 pt-0.5">
                        مقابل:
                      </span>
                      <span className="font-semibold text-[#B45309]">
                        {listing.barterWanted}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 text-sm text-[#525B68]">
                <span className="text-xs text-[#64748B]">المعلن: </span>
                <span className="font-semibold text-[#111827]">{listing.sellerName}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={telHref}
                  className="inline-flex h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#047857] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span dir="ltr" className="tabular-nums">
                    {listing.sellerPhone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D8DCE2] bg-white px-4 text-sm font-medium text-[#111827] hover:bg-[#F5F7F9] cursor-pointer whitespace-nowrap"
                >
                  {phoneCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#047857]" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>نسخ الرقم</span>
                    </>
                  )}
                </button>
              </div>

              {listing.type === 'barter' && (
                <button
                  type="button"
                  onClick={() => setShowBarterForm((prev) => !prev)}
                  className="mt-2.5 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#B45309] bg-[#FFFBEB] px-4 text-sm font-semibold text-[#92400E] hover:bg-[#FEF3C7] cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span>{showBarterForm ? 'إخفاء نموذج المقايضة' : 'تقديم عرض مقايضة'}</span>
                </button>
              )}

              {listing.isUserCreated && onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(listing.id)}
                  className="mt-3 inline-flex h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>حذف هذا الإعلان</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-[#F0F2F5] pt-5">
            <h3 className="text-sm font-bold text-[#111827] mb-2">التفاصيل والوصف</h3>
            <p className="text-[15px] leading-relaxed text-[#374151]">
              {listing.description}
            </p>
          </div>

          {listing.type === 'barter' && showBarterForm && (
            <form
              onSubmit={handleBarterSubmit}
              className="mt-6 rounded-xl border border-[#E5E8EC] bg-[#F8FAFB] p-4 md:p-5 space-y-3.5"
            >
              <h3 className="text-sm font-bold text-[#111827]">
                اقترح سلعتك للمقايضة
              </h3>
              {formError && (
                <p className="text-xs font-medium text-[#B91C1C]">{formError}</p>
              )}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <input
                  type="text"
                  value={offeredItem}
                  onChange={(e) => setOfferedItem(e.target.value)}
                  placeholder="السلعة التي تعرضها *"
                  className="h-[44px] rounded-lg border border-[#D8DCE2] bg-white px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
                />
                <input
                  type="text"
                  value={cashDiff}
                  onChange={(e) => setCashDiff(e.target.value)}
                  placeholder="فارق السعر إن وجد (اختياري)"
                  className="h-[44px] rounded-lg border border-[#D8DCE2] bg-white px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
                />
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="الاسم الكامل *"
                  className="h-[44px] rounded-lg border border-[#D8DCE2] bg-white px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
                />
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="رقم الهاتف *"
                  className="h-[44px] rounded-lg border border-[#D8DCE2] bg-white px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
                />
              </div>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="ملاحظة قصيرة حول حالة السلعة..."
                className="w-full rounded-lg border border-[#D8DCE2] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-[42px] items-center justify-center rounded-lg bg-[#047857] px-5 text-sm font-semibold text-white hover:bg-[#065F46] cursor-pointer"
              >
                حفظ وإرسال عرض المقايضة
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
