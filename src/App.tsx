import { useEffect, useMemo, useState } from 'react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Plus,
  UserRound,
  LogOut,
  Mail,
} from 'lucide-react';

import { supabase } from './lib/supabase';
import { getWilayaByCode } from './data/algeriaLocations';
import {
  INITIAL_LISTINGS,
  INITIAL_STORES,
} from './data/marketplaceSeed';

import {
  ActiveTab,
  BarterProposal,
  CategoryId,
  Listing,
  ListingType,
  Store,
} from './types/marketplace';

import { AddListingModal } from './components/AddListingModal';
import { AuthModal } from './components/AuthModal';
import { BarterSectionCard } from './components/BarterSectionCard';
import { BottomNav } from './components/BottomNav';
import { CategoriesView } from './components/CategoriesView';
import { Header } from './components/Header';
import { ListingCard } from './components/ListingCard';
import { ListingDetailModal } from './components/ListingDetailModal';
import { Logo } from './components/Logo';
import { RequestCard } from './components/RequestCard';
import { SavedView } from './components/SavedView';
import { SearchLocationHero } from './components/SearchLocationHero';
import { StoreCard } from './components/StoreCard';
import { StoreDetailModal } from './components/StoreDetailModal';

const STORAGE_KEYS = {
  userListings: 'chriwbi3_user_listings_v1',
  favorites: 'chriwbi3_favorites_v1',
  proposals: 'chriwbi3_barter_proposals_v1',
  wilaya: 'chriwbi3_selected_wilaya_v1',
  commune: 'chriwbi3_selected_commune_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedWilaya, setSelectedWilaya] = useState<string>(() =>
    readJson<string>(STORAGE_KEYS.wilaya, '16')
  );

  const [selectedCommune, setSelectedCommune] = useState<string>(() =>
    readJson<string>(STORAGE_KEYS.commune, '')
  );

  const [userListings, setUserListings] = useState<Listing[]>(() =>
    readJson<Listing[]>(STORAGE_KEYS.userListings, [])
  );

  const [favorites, setFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.favorites, [])
  );

  const [barterProposals, setBarterProposals] = useState<BarterProposal[]>(() =>
    readJson<BarterProposal[]>(STORAGE_KEYS.proposals, [])
  );

  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profilePageOpen, setProfilePageOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState<SupabaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [addModalDefaultType, setAddModalDefaultType] = useState<ListingType>('sale');
  const [toast, setToast] = useState<string | null>(null);

  // متابعة جلسة المستخدم واستعادتها عند فتح التطبيق
  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error('Session error:', error);
      }

      setCurrentUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(session?.user ?? null);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.userListings, JSON.stringify(userListings));
    } catch {
      // Ignore storage errors
    }
  }, [userListings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.proposals, JSON.stringify(barterProposals));
    } catch {
      // Ignore storage errors
    }
  }, [barterProposals]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wilaya, JSON.stringify(selectedWilaya));
      localStorage.setItem(STORAGE_KEYS.commune, JSON.stringify(selectedCommune));
    } catch {
      // Ignore storage errors
    }
  }, [selectedWilaya, selectedCommune]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const allListings = useMemo(
    () => [...userListings, ...INITIAL_LISTINGS],
    [userListings]
  );

  const matchesSearch = (item: Listing, q: string) => {
    if (!q) return true;
    const norm = q.trim().toLowerCase();

    return (
      item.title.toLowerCase().includes(norm) ||
      item.description.toLowerCase().includes(norm) ||
      item.wilayaName.toLowerCase().includes(norm) ||
      item.commune.toLowerCase().includes(norm) ||
      item.sellerName.toLowerCase().includes(norm) ||
      (item.barterOffer?.toLowerCase().includes(norm) ?? false) ||
      (item.barterWanted?.toLowerCase().includes(norm) ?? false)
    );
  };

  const filteredListings = useMemo(() => {
    return allListings.filter((item) => {
      if (!matchesSearch(item, searchQuery)) return false;
      if (selectedWilaya && item.wilayaCode !== selectedWilaya) return false;
      if (selectedCommune && item.commune !== selectedCommune) return false;
      return true;
    });
  }, [allListings, searchQuery, selectedWilaya, selectedCommune]);

  const filteredStores = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return INITIAL_STORES.filter((store) => {
      const matchQ =
        !q ||
        store.name.toLowerCase().includes(q) ||
        store.specialty.toLowerCase().includes(q) ||
        store.wilayaName.toLowerCase().includes(q) ||
        store.commune.toLowerCase().includes(q);

      const matchWilaya = !selectedWilaya || store.wilayaCode === selectedWilaya;
      const matchCommune = !selectedCommune || store.commune === selectedCommune;

      return matchQ && matchWilaya && matchCommune;
    });
  }, [searchQuery, selectedWilaya, selectedCommune]);

  const nearbyListings = useMemo(() => {
    const saleItems = allListings.filter(
      (item) => item.type === 'sale' && matchesSearch(item, searchQuery)
    );

    if (!selectedWilaya) return saleItems.slice(0, 4);

    const exactCommune = selectedCommune
      ? saleItems.filter(
          (i) => i.wilayaCode === selectedWilaya && i.commune === selectedCommune
        )
      : [];

    const sameWilaya = saleItems.filter(
      (i) => i.wilayaCode === selectedWilaya && i.commune !== selectedCommune
    );

    const others = saleItems.filter((i) => i.wilayaCode !== selectedWilaya);

    return [...exactCommune, ...sameWilaya, ...others].slice(0, 4);
  }, [allListings, searchQuery, selectedWilaya, selectedCommune]);

  const featuredListings = useMemo(() => {
    const list = allListings.filter(
      (i) => i.isFeatured && i.type === 'sale' && matchesSearch(i, searchQuery)
    );

    return list.slice(0, 6);
  }, [allListings, searchQuery]);

  const latestSaleListings = useMemo(
    () => filteredListings.filter((i) => i.type === 'sale'),
    [filteredListings]
  );

  const barterListings = useMemo(
    () => filteredListings.filter((i) => i.type === 'barter'),
    [filteredListings]
  );

  const wantedListings = useMemo(
    () => filteredListings.filter((i) => i.type === 'wanted'),
    [filteredListings]
  );

  const activeWilayaName = selectedWilaya
    ? getWilayaByCode(selectedWilaya)?.name ?? ''
    : '';

  const handleWilayaChange = (code: string) => {
    setSelectedWilaya(code);
    setSelectedCommune('');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedWilaya('');
    setSelectedCommune('');
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);

      showToast(
        exists
          ? 'تمت الإزالة من المفضلة'
          : 'تم حفظ الإعلان في المفضلة'
      );

      return exists
        ? prev.filter((fid) => fid !== id)
        : [id, ...prev];
    });
  };

  const handleCreateListing = (listing: Listing) => {
    setUserListings((prev) => [listing, ...prev]);
    setAddModalOpen(false);

    if (listing.type === 'barter') {
      setActiveTab('barter');
    } else if (listing.type === 'wanted') {
      setActiveTab('requests');
    } else {
      setActiveTab('home');
    }

    showToast('تم نشر إعلانك بنجاح');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteListing = (id: string) => {
    setUserListings((prev) => prev.filter((l) => l.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
    setSelectedListing(null);
    showToast('تم حذف الإعلان');
  };

  const handleSubmitBarterProposal = (
    proposal: Omit<BarterProposal, 'id' | 'createdAt'>
  ) => {
    const newProposal: BarterProposal = {
      ...proposal,
      id: `prop-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    setBarterProposals((prev) => [newProposal, ...prev]);
    showToast('تم حفظ وإرسال عرض المقايضة بنجاح');
  };

  const openAddWithType = (type: ListingType = 'sale') => {
    if (!currentUser) {
      setAuthModalOpen(true);
      showToast('يرجى تسجيل الدخول قبل إضافة إعلان');
      return;
    }

    setAddModalDefaultType(type);
    setAddModalOpen(true);
  };

  const handleTabSelect = (tab: ActiveTab) => {
    setActiveTab(tab);
    setProfilePageOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAccount = () => {
    if (authLoading) return;

    if (currentUser) {
      setProfilePageOpen(true);
      setAuthModalOpen(false);
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      showToast('تعذر تسجيل الخروج، حاول مرة أخرى');
      return;
    }

    setProfilePageOpen(false);
    setAuthModalOpen(false);
    showToast('تم تسجيل الخروج بنجاح');
  };

  const storesToShow = filteredStores.length > 0
    ? filteredStores
    : INITIAL_STORES;

  return (
    <div className="min-h-screen bg-[#F5F7F9] text-[#111827] pb-[82px]">

      <Header
        activeTab={activeTab}
        onSelectTab={handleTabSelect}
        onOpenAdd={() => openAddWithType('sale')}
        onOpenAuth={handleOpenAccount}
      />

      {profilePageOpen && currentUser ? (
        <main dir="rtl" className="mx-auto min-h-[70vh] max-w-4xl px-4 py-10">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => setProfilePageOpen(false)}
              className="mb-5 inline-flex items-center gap-2 font-semibold text-emerald-700"
            >
              <ArrowLeft className="h-5 w-5" />
              العودة إلى المتجر
            </button>

            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
              <div className="bg-gradient-to-br from-emerald-700 to-teal-600 px-6 py-10 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20">
                    <UserRound size={40} />
                  </div>

                  <div>
                    <h1 className="text-2xl font-extrabold">حسابي</h1>
                    <p className="mt-1 text-sm text-emerald-50">
                      مرحباً بك في مجتمع شري وبيع
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div className="rounded-2xl bg-gray-50 p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <UserRound className="text-emerald-700" />
                    <div>
                      <p className="text-sm text-gray-500">الاسم الكامل</p>
                      <p className="font-bold text-gray-900">
                        {currentUser.user_metadata?.full_name || 'لم يتم تحديد الاسم'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="text-emerald-700" />
                    <div>
                      <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                      <p className="font-bold text-gray-900" dir="ltr">
                        {currentUser.email || ''}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm text-gray-500">إعلاناتي المحفوظة على هذا الجهاز</p>
                    <p className="mt-2 text-2xl font-extrabold text-emerald-700">
                      {userListings.length}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-sm text-gray-500">المفضلة على هذا الجهاز</p>
                    <p className="mt-2 text-2xl font-extrabold text-emerald-700">
                      {favorites.length}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setProfilePageOpen(false);
                    setActiveTab('saved');
                  }}
                  className="w-full rounded-xl border border-emerald-200 py-3 font-bold text-emerald-700 hover:bg-emerald-50"
                >
                  عرض إعلاناتي والمحفوظات
                </button>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 py-3 font-bold text-red-600 hover:bg-red-100"
                >
                  <LogOut size={19} />
                  تسجيل الخروج
                </button>
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main>
          {activeTab === 'home' && (
            <>
              <SearchLocationHero
                searchQuery={searchQuery}
                selectedWilaya={selectedWilaya}
                selectedCommune={selectedCommune}
                totalResults={filteredListings.length}
                onSearchChange={setSearchQuery}
                onWilayaChange={handleWilayaChange}
                onCommuneChange={setSelectedCommune}
                onClearFilters={handleClearFilters}
                onOpenAdd={() => openAddWithType('sale')}
              />

              <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 md:space-y-14 md:px-6 md:py-10">

                <section aria-labelledby="nearby-heading">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 id="nearby-heading" className="text-xl font-bold text-[#111827] md:text-2xl">
                        المنتجات القريبة
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-[#525B68]">
                        <MapPin className="w-4 h-4 text-[#047857] shrink-0" />
                        <span>
                          {activeWilayaName
                            ? `مرتبة حسب قربها من ${selectedCommune ? `${selectedCommune}، ` : ''}${activeWilayaName}`
                            : 'اختر ولايتك بالأعلى لترتيب الإعلانات الأقرب إليك'}
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTabSelect('categories')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] cursor-pointer whitespace-nowrap"
                    >
                      <span>تصفح الكل</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
                    {nearbyListings.map((item) => (
                      <ListingCard
                        key={item.id}
                        listing={item}
                        isFavorite={favorites.includes(item.id)}
                        isNearbyMatch={Boolean(selectedWilaya && item.wilayaCode === selectedWilaya)}
                        onToggleFavorite={handleToggleFavorite}
                        onSelect={setSelectedListing}
                      />
                    ))}
                  </div>
                </section>

                {featuredListings.length > 0 && (
                  <section aria-labelledby="featured-heading">
                    <div className="mb-5 flex items-end justify-between gap-3">
                      <div>
                        <h2 id="featured-heading" className="text-xl font-bold text-[#111827] md:text-2xl">
                          المنتجات المميزة
                        </h2>
                        <p className="mt-1 text-sm text-[#525B68]">
                          مختارات موثقة بجودة عالية وصور واضحة
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
                      {featuredListings.map((item) => (
                        <ListingCard
                          key={item.id}
                          listing={item}
                          isFavorite={favorites.includes(item.id)}
                          onToggleFavorite={handleToggleFavorite}
                          onSelect={setSelectedListing}
                        />
                      ))}
                    </div>
                  </section>
                )}

                <section aria-labelledby="latest-heading">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 id="latest-heading" className="text-xl font-bold text-[#111827] md:text-2xl">
                        أحدث الإعلانات
                      </h2>
                      <p className="mt-1 text-sm text-[#525B68]">
                        آخر السلع المعروضة للبيع ضمن نطاق البحث المختار
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openAddWithType('sale')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      <span>انشر إعلانك</span>
                    </button>
                  </div>

                  {latestSaleListings.length === 0 ? (
                    <div className="rounded-xl border border-[#E5E8EC] bg-white px-6 py-12 text-center">
                      <p className="text-sm font-semibold text-[#111827]">
                        لا توجد إعلانات بيع مطابقة لبحثك في هذه المنطقة.
                      </p>
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className="mt-3 text-sm font-semibold text-[#047857] hover:underline cursor-pointer"
                      >
                        عرض كل الولايات
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
                      {latestSaleListings.map((item) => (
                        <ListingCard
                          key={item.id}
                          listing={item}
                          isFavorite={favorites.includes(item.id)}
                          isNearbyMatch={Boolean(selectedWilaya && item.wilayaCode === selectedWilaya)}
                          onToggleFavorite={handleToggleFavorite}
                          onSelect={setSelectedListing}
                        />
                      ))}
                    </div>
                  )}
                </section>

                <section aria-labelledby="stores-heading">
                  <div className="mb-5 flex items-end justify-between gap-3">
                    <div>
                      <h2 id="stores-heading" className="text-xl font-bold text-[#111827] md:text-2xl">
                        المتاجر والشركات
                      </h2>
                      <p className="mt-1 text-sm text-[#525B68]">
                        {filteredStores.length > 0 && selectedWilaya
                          ? `متاجر وشركات نشطة في ${activeWilayaName}`
                          : 'محلات ومعارض محلية موثوقة في مختلف الولايات'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTabSelect('stores')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] cursor-pointer whitespace-nowrap"
                    >
                      <span>كل المتاجر</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
                    {storesToShow.slice(0, 6).map((store) => (
                      <StoreCard
                        key={store.id}
                        store={store}
                        listingCount={allListings.filter((l) => l.storeId === store.id).length}
                        onSelect={setSelectedStore}
                      />
                    ))}
                  </div>
                </section>

                <section aria-labelledby="barter-heading">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 id="barter-heading" className="text-xl font-bold text-[#111827] md:text-2xl">
                        قسم المقايضة
                      </h2>
                      <p className="mt-1 text-sm text-[#525B68]">
                        بادل سلعتك بسلعة أخرى مباشرة مع أو بدون فارق سعر
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => openAddWithType('barter')}
                        className="text-sm font-semibold text-[#B45309] hover:text-[#92400E] cursor-pointer whitespace-nowrap"
                      >
                        أضف عرض مقايضة
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabSelect('barter')}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#047857] hover:text-[#065F46] cursor-pointer whitespace-nowrap"
                      >
                        <span>عرض الكل</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
                    {(barterListings.length > 0
                      ? barterListings
                      : allListings.filter((i) => i.type === 'barter')
                    ).map((item) => (
                      <BarterSectionCard
                        key={item.id}
                        listing={item}
                        onSelect={setSelectedListing}
                      />
                    ))}
                  </div>
                </section>

                <section aria-labelledby="requests-heading">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 id="requests-heading" className="text-xl font-bold text-[#111827] md:text-2xl">
                        طلبات البحث
                      </h2>
                      <p className="mt-1 text-sm text-[#525B68]">
                        مشترون يبحثون عن منتجات محددة بميزانية جاهزة
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => openAddWithType('wanted')}
                        className="text-sm font-semibold text-[#111827] hover:text-[#047857] cursor-pointer whitespace-nowrap"
                      >
                        أضف طلب بحث
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabSelect('requests')}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#047857] hover:text-[#065F46] cursor-pointer whitespace-nowrap"
                      >
                        <span>عرض الكل</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
                    {(wantedListings.length > 0
                      ? wantedListings
                      : allListings.filter((i) => i.type === 'wanted')
                    ).map((item) => (
                      <RequestCard
                        key={item.id}
                        listing={item}
                        onSelect={setSelectedListing}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {activeTab === 'categories' && (
            <CategoriesView
              listings={allListings}
              favorites={favorites}
              selectedCategory={selectedCategory}
              selectedWilaya={selectedWilaya}
              onSelectCategory={setSelectedCategory}
              onToggleFavorite={handleToggleFavorite}
              onSelectListing={setSelectedListing}
            />
          )}

          {activeTab === 'stores' && (
            <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10 space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-[#111827] md:text-3xl">
                  المتاجر والشركات
                </h1>
                <p className="mt-1.5 text-sm text-[#525B68]">
                  دليل المتاجر والمعارض النشطة على CHRI W BI3 عبر الولايات الجزائرية
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {INITIAL_STORES.map((store) => (
                  <StoreCard
                    key={store.id}
                    store={store}
                    listingCount={allListings.filter((l) => l.storeId === store.id).length}
                    onSelect={setSelectedStore}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'barter' && (
            <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-[#111827] md:text-3xl">
                    قسم المقايضة
                  </h1>
                  <p className="mt-1.5 text-sm text-[#525B68]">
                    اعرض ما تملكه وتبادل مباشرة مع بائعين في ولايتك
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openAddWithType('barter')}
                  className="inline-flex h-[42px] items-center gap-2 rounded-lg bg-[#047857] px-4 text-sm font-semibold text-white hover:bg-[#065F46] cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>أضف عرض مقايضة</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
                {allListings
                  .filter((item) => item.type === 'barter')
                  .map((item) => (
                    <BarterSectionCard
                      key={item.id}
                      listing={item}
                      onSelect={setSelectedListing}
                    />
                  ))}
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-[#111827] md:text-3xl">
                    طلبات البحث
                  </h1>
                  <p className="mt-1.5 text-sm text-[#525B68]">
                    لم تجد ما تبحث عنه؟ انشر طلبك وسيصل مباشرة لمن يمتلك المنتج.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openAddWithType('wanted')}
                  className="inline-flex h-[42px] items-center gap-2 rounded-lg bg-[#047857] px-4 text-sm font-semibold text-white hover:bg-[#065F46] cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>أضف طلب بحث</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {allListings
                  .filter((item) => item.type === 'wanted')
                  .map((item) => (
                    <RequestCard
                      key={item.id}
                      listing={item}
                      onSelect={setSelectedListing}
                    />
                  ))}
              </div>
            </div>
          )}

          {activeTab === 'saved' && (
            <SavedView
              listings={allListings}
              favorites={favorites}
              barterProposals={barterProposals}
              onToggleFavorite={handleToggleFavorite}
              onSelectListing={setSelectedListing}
              onDeleteListing={handleDeleteListing}
              onOpenAdd={() => openAddWithType('sale')}
            />
          )}
        </main>
      )}

      {!profilePageOpen && (
        <footer className="mt-12 border-t border-[#E5E8EC] bg-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-7 sm:flex-row sm:items-center md:px-6">
            <Logo />
            <p className="text-xs text-[#525B68]">
              منصة جزائرية للبيع والشراء والمقايضة وطلبات البحث · © 2026 CHRI W BI3
            </p>
          </div>
        </footer>
      )}

      <BottomNav
        activeTab={activeTab}
        savedCount={favorites.length + userListings.length}
        onSelectTab={handleTabSelect}
      />

      {selectedListing && (
        <ListingDetailModal
          listing={selectedListing}
          isFavorite={favorites.includes(selectedListing.id)}
          onClose={() => setSelectedListing(null)}
          onToggleFavorite={handleToggleFavorite}
          onDelete={
            selectedListing.isUserCreated ? handleDeleteListing : undefined
          }
          onSubmitBarterProposal={handleSubmitBarterProposal}
          onNotify={showToast}
        />
      )}

      {selectedStore && (
        <StoreDetailModal
          store={selectedStore}
          listings={allListings.filter((l) => l.storeId === selectedStore.id)}
          favorites={favorites}
          onClose={() => setSelectedStore(null)}
          onToggleFavorite={handleToggleFavorite}
          onSelectListing={setSelectedListing}
        />
      )}

      {addModalOpen && (
        <AddListingModal
          defaultWilaya={selectedWilaya || '16'}
          defaultCommune={selectedCommune}
          defaultType={addModalDefaultType}
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCreateListing}
        />
      )}

      {authModalOpen && (
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onLogin={() => {
            setAuthModalOpen(false);
            setProfilePageOpen(true);
          }}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[78px] left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-medium text-white shadow-lg whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
