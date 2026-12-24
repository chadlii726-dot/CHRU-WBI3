import { ChangeEvent, FormEvent, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ALGERIA_WILAYAS, getWilayaByCode } from '../data/algeriaLocations';
import { CATEGORIES } from '../data/marketplaceSeed';
import {
  CategoryId,
  ItemCondition,
  Listing,
  ListingType,
} from '../types/marketplace';

interface AddListingModalProps {
  defaultWilaya?: string;
  defaultCommune?: string;
  defaultType?: ListingType;
  onClose: () => void;
  onCreate: (listing: Listing) => void;
}

const CONDITIONS: ItemCondition[] = [
  'جديد',
  'شبه جديد',
  'مستعمل بحالة جيدة',
  'قابل للتفاوض',
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('canvas'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function AddListingModal({
  defaultWilaya = '16',
  defaultCommune = '',
  defaultType = 'sale',
  onClose,
  onCreate,
}: AddListingModalProps) {
  const [type, setType] = useState<ListingType>(defaultType);
  const [category, setCategory] = useState<CategoryId>('phones');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [barterOffer, setBarterOffer] = useState('');
  const [barterWanted, setBarterWanted] = useState('');
  const [condition, setCondition] = useState<ItemCondition>('شبه جديد');
  const [wilayaCode, setWilayaCode] = useState(defaultWilaya || '16');
  const activeWilaya = getWilayaByCode(wilayaCode) ?? ALGERIA_WILAYAS[0];
  const [commune, setCommune] = useState(
    defaultCommune && activeWilaya.communes.includes(defaultCommune)
      ? defaultCommune
      : activeWilaya.communes[0]
  );
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [description, setDescription] = useState('');
  const [imageData, setImageData] = useState<string | undefined>(undefined);
  const [error, setError] = useState('');

  const handleWilayaChange = (code: string) => {
    setWilayaCode(code);
    const nextWilaya = getWilayaByCode(code);
    setCommune(nextWilaya?.communes[0] ?? '');
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('يرجى اختيار ملف صورة صالح.');
      return;
    }
    try {
      const compressed = await compressImageFile(file);
      setImageData(compressed);
      setError('');
    } catch {
      setError('تعذرت قراءة الصورة المختارة.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('يرجى إدخال عنوان واضح للإعلان.');
      return;
    }
    if (type === 'sale' && (!price || Number(price) <= 0)) {
      setError('يرجى إدخال سعر صحيح بالدينار الجزائري.');
      return;
    }
    if (type === 'barter' && (!barterOffer.trim() || !barterWanted.trim())) {
      setError('يرجى تحديد السلعة التي تعرضها والسلعة التي تبحث عنها للمقايضة.');
      return;
    }
    if (!sellerName.trim() || !sellerPhone.trim()) {
      setError('يرجى إدخال اسم المعلن ورقم الهاتف للتواصل.');
      return;
    }

    const newListing: Listing = {
      id: `user-${Date.now()}`,
      type,
      title: title.trim(),
      description:
        description.trim() || 'للمزيد من التفاصيل والمعاينة المباشرة يرجى الاتصال.',
      category,
      wilayaCode: activeWilaya.code,
      wilayaName: activeWilaya.name,
      commune: commune || activeWilaya.communes[0],
      price: type === 'sale' ? Number(price) : undefined,
      maxBudget: type === 'wanted' && price ? Number(price) : undefined,
      barterOffer: type === 'barter' ? barterOffer.trim() : undefined,
      barterWanted: type === 'barter' ? barterWanted.trim() : undefined,
      condition: type !== 'wanted' ? condition : undefined,
      image: imageData,
      sellerName: sellerName.trim(),
      sellerPhone: sellerPhone.trim(),
      createdAt: new Date().toISOString(),
      createdLabel: 'الآن',
      isUserCreated: true,
    };

    onCreate(newListing);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="إضافة إعلان جديد"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-[#E5E8EC] bg-white md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E8EC] px-5 py-4">
          <h2 className="text-lg font-bold text-[#111827]">إضافة إعلان جديد</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E8EC] text-[#525B68] hover:bg-[#F5F7F9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 md:p-6 space-y-4">
          {/* Segmented listing type */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
              نوع الإعلان
            </label>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F1F3F5] p-1">
              {(
                [
                  { id: 'sale', label: 'للبيع' },
                  { id: 'barter', label: 'للمقايضة' },
                  { id: 'wanted', label: 'طلب بحث' },
                ] as { id: ListingType; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setType(tab.id);
                    setError('');
                  }}
                  className={`h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    type === tab.id
                      ? 'bg-white text-[#047857]'
                      : 'text-[#525B68] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]">
              {error}
            </p>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
              عنوان الإعلان *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                type === 'wanted'
                  ? 'مثال: أبحث عن حاسوب محمول خفيف للعمل'
                  : type === 'barter'
                  ? 'مثال: مقايضة هاتف رائد بحاسوب محمول'
                  : 'مثال: هاتف ذكي 256 جيغا مع العلبة'
              }
              className="h-[44px] w-full rounded-lg border border-[#D8DCE2] px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                القسم
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
                className="h-[44px] w-full rounded-lg border border-[#D8DCE2] bg-white px-3 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {type !== 'wanted' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                  الحالة
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as ItemCondition)}
                  className="h-[44px] w-full rounded-lg border border-[#D8DCE2] bg-white px-3 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
                >
                  {CONDITIONS.map((cond) => (
                    <option key={cond} value={cond}>
                      {cond}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {type === 'sale' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                  السعر (د.ج) *
                </label>
                <input
                  type="number"
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="مثال: 65000"
                  className="h-[44px] w-full rounded-lg border border-[#D8DCE2] px-3.5 text-sm text-[#111827] tabular-nums focus:border-[#047857] focus:outline-none"
                />
              </div>
            )}

            {type === 'wanted' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                  الميزانية القصوى (د.ج - اختياري)
                </label>
                <input
                  type="number"
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="مثال: 120000"
                  className="h-[44px] w-full rounded-lg border border-[#D8DCE2] px-3.5 text-sm text-[#111827] tabular-nums focus:border-[#047857] focus:outline-none"
                />
              </div>
            )}
          </div>

          {type === 'barter' && (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                  السلعة التي تعرضها *
                </label>
                <input
                  type="text"
                  value={barterOffer}
                  onChange={(e) => setBarterOffer(e.target.value)}
                  placeholder="مثال: ساعة ذكية أصلية"
                  className="h-[44px] w-full rounded-lg border border-[#D8DCE2] px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                  تبحث مقابلها عن *
                </label>
                <input
                  type="text"
                  value={barterWanted}
                  onChange={(e) => setBarterWanted(e.target.value)}
                  placeholder="مثال: سماعات لاسلكية أو هاتف"
                  className="h-[44px] w-full rounded-lg border border-[#D8DCE2] px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                الولاية
              </label>
              <select
                value={wilayaCode}
                onChange={(e) => handleWilayaChange(e.target.value)}
                className="h-[44px] w-full rounded-lg border border-[#D8DCE2] bg-white px-3 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
              >
                {ALGERIA_WILAYAS.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.code} - {w.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                البلدية
              </label>
              <select
                value={commune}
                onChange={(e) => setCommune(e.target.value)}
                className="h-[44px] w-full rounded-lg border border-[#D8DCE2] bg-white px-3 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
              >
                {activeWilaya.communes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                الاسم أو اسم المتجر *
              </label>
              <input
                type="text"
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="مثال: كريم بن علي"
                className="h-[44px] w-full rounded-lg border border-[#D8DCE2] px-3.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
                رقم الهاتف *
              </label>
              <input
                type="tel"
                value={sellerPhone}
                onChange={(e) => setSellerPhone(e.target.value)}
                placeholder="0550 00 00 00"
                className="h-[44px] w-full rounded-lg border border-[#D8DCE2] px-3.5 text-sm text-[#111827] tabular-nums focus:border-[#047857] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
              الوصف والتفاصيل
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="اذكر حالة المنتج، الملحقات المتوفرة، وأفضل وقت للتواصل..."
              className="w-full rounded-lg border border-[#D8DCE2] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#047857] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#525B68]">
              صورة الإعلان (اختياري)
            </label>
            <div className="flex items-center gap-3">
              <label className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#CBD2D9] bg-[#F8FAFB] px-4 text-sm font-medium text-[#374151] hover:border-[#047857] hover:text-[#047857]">
                <Upload className="w-4 h-4" />
                <span>{imageData ? 'تغيير الصورة' : 'اختر صورة من جهازك'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              {imageData && (
                <div className="flex items-center gap-2">
                  <img
                    src={imageData}
                    alt="معاينة"
                    className="h-10 w-12 rounded-md object-cover border border-[#E5E8EC]"
                  />
                  <button
                    type="button"
                    onClick={() => setImageData(undefined)}
                    className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                  >
                    إزالة
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#F0F2F5] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-[44px] rounded-lg border border-[#D8DCE2] bg-white px-5 text-sm font-medium text-[#374151] hover:bg-[#F5F7F9] cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="h-[44px] rounded-lg bg-[#047857] px-6 text-sm font-semibold text-white hover:bg-[#065F46] cursor-pointer"
            >
              نشر الإعلان الآن
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
