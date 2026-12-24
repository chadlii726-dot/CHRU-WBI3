export type ListingType = 'sale' | 'barter' | 'wanted';

export type CategoryId =
  | 'phones'
  | 'vehicles'
  | 'realestate'
  | 'computers'
  | 'furniture'
  | 'watches'
  | 'appliances'
  | 'services';

export type ActiveTab = 'home' | 'categories' | 'barter' | 'requests' | 'stores' | 'saved';

export type ItemCondition = 'جديد' | 'شبه جديد' | 'مستعمل بحالة جيدة' | 'قابل للتفاوض';

export interface Wilaya {
  code: string;
  name: string;
  communes: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  description: string;
  accentBg: string;
  accentText: string;
}

export interface Listing {
  id: string;
  type: ListingType;
  title: string;
  description: string;
  category: CategoryId;
  wilayaCode: string;
  wilayaName: string;
  commune: string;
  price?: number;
  maxBudget?: number;
  barterOffer?: string;
  barterWanted?: string;
  condition?: ItemCondition;
  image?: string;
  sellerName: string;
  sellerPhone: string;
  storeId?: string;
  isFeatured?: boolean;
  createdAt: string;
  createdLabel: string;
  isUserCreated?: boolean;
}

export interface Store {
  id: string;
  name: string;
  specialty: string;
  category: CategoryId;
  wilayaCode: string;
  wilayaName: string;
  commune: string;
  address: string;
  phone: string;
  hours: string;
  verified: boolean;
  description: string;
  initials: string;
  accentClass: string;
}

export interface BarterProposal {
  id: string;
  listingId: string;
  listingTitle: string;
  offeredItem: string;
  cashDiff?: string;
  contactName: string;
  contactPhone: string;
  message: string;
  createdAt: string;
}
