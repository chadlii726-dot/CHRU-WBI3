import { ChevronDown, MapPin, Plus, Search, X } from 'lucide-react';
import { ALGERIA_WILAYAS, getWilayaByCode } from '../data/algeriaLocations';

interface SearchLocationHeroProps {
  searchQuery: string;
  selectedWilaya: string;
  selectedCommune: string;
  totalResults: number;
  onSearchChange: (val: string) => void;
  onWilayaChange: (wilayaCode: string) => void;
  onCommuneChange: (commune: string) => void;
  onClearFilters: () => void;
  onOpenAdd: () => void;
}

export function SearchLocationHero({
  searchQuery,
  selectedWilaya,
  selectedCommune,
  totalResults,
  onSearchChange,
  onWilayaChange,
  onCommuneChange,
  onClearFilters,
  onOpenAdd,
}: SearchLocationHeroProps) {
  const activeWilaya = selectedWilaya ? getWilayaByCode(selectedWilaya) : undefined;
  const hasFilters = Boolean(searchQuery.trim() || selectedWilaya || selectedCommune);

  return (
    <section className="border-b border-[#E5E8EC] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <div className="max-w-3xl mb-6 md:mb-8">
          <h1
            className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.2] tracking-tight text-[#111827] mb-2.5"
            style={{ textWrap: 'balance' }}
          >
            بيع وشراء ومقايضة في ولايتك بكل سهولة
          </h1>
          <p className="text-[15px] md:text-[16px] leading-relaxed text-[#525B68]">
            اكتشف آلاف الإعلانات القريبة منك، تصفح المتاجر الموثوقة، أضف طلب بحث أو اعرض سلعتك للمقايضة.
          </p>
        </div>

        {/* Large Unified Search + Wilaya + Commune Bar */}
        <div className="rounded-2xl border border-[#D8DCE2] bg-[#F8FAFB] p-2.5 md:p-3">
          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12">
            {/* Search Input */}
            <div className="relative lg:col-span-5">
              <Search
                className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#64748B]"
                strokeWidth={2}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="عن ماذا تبحث؟ هاتف، سيارة، شقة، حاسوب..."
                className="h-[52px] w-full rounded-xl border border-[#E5E8EC] bg-white pr-11 pl-10 text-[15px] text-[#111827] placeholder:text-[#7A8494] transition-colors focus:border-[#047857] focus:outline-none"
                aria-label="البحث في الإعلانات"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="مسح البحث"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F3F5] hover:text-[#111827] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Wilaya Selector */}
            <div className="relative lg:col-span-3">
              <MapPin
                className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#047857]"
                strokeWidth={2}
              />
              <select
                value={selectedWilaya}
                onChange={(e) => onWilayaChange(e.target.value)}
                className="h-[52px] w-full appearance-none rounded-xl border border-[#E5E8EC] bg-white pr-10 pl-9 text-[15px] font-medium text-[#111827] transition-colors focus:border-[#047857] focus:outline-none cursor-pointer"
                aria-label="اختيار الولاية"
              >
                <option value="">كل الولايات</option>
                {ALGERIA_WILAYAS.map((wilaya) => (
                  <option key={wilaya.code} value={wilaya.code}>
                    {wilaya.code} - {wilaya.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            </div>

            {/* Commune Selector */}
            <div className="relative lg:col-span-2">
              <select
                value={selectedCommune}
                onChange={(e) => onCommuneChange(e.target.value)}
                disabled={!activeWilaya}
                className="h-[52px] w-full appearance-none rounded-xl border border-[#E5E8EC] bg-white px-4 pl-9 text-[15px] font-medium text-[#111827] transition-colors focus:border-[#047857] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#F1F3F5] disabled:text-[#8C96A5] cursor-pointer"
                aria-label="اختيار البلدية"
              >
                <option value="">
                  {activeWilaya ? 'كل البلديات' : 'البلدية'}
                </option>
                {activeWilaya?.communes.map((commune) => (
                  <option key={commune} value={commune}>
                    {commune}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            </div>

            {/* Action Button */}
            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={onOpenAdd}
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#047857] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#065F46] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                <span>إضافة إعلان</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet status & reset line */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525B68]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular-nums font-medium text-[#111827]">
              {totalResults} نتيجة متاحة
            </span>
            {activeWilaya && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  النطاق: {selectedCommune ? `${selectedCommune}، ` : ''}
                  {activeWilaya.name}
                </span>
              </>
            )}
            {searchQuery.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span>بحث عن: «{searchQuery.trim()}»</span>
              </>
            )}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="font-semibold text-[#047857] hover:text-[#065F46] hover:underline cursor-pointer whitespace-nowrap"
            >
              إعادة تعيين الفلاتر
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
