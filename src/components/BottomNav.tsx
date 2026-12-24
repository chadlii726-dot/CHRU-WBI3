import {
  ArrowLeftRight,
  Bookmark,
  Compass,
  Grid2x2,
  SearchCheck,
} from 'lucide-react';
import { ActiveTab } from '../types/marketplace';

interface BottomNavProps {
  activeTab: ActiveTab;
  savedCount: number;
  onSelectTab: (tab: ActiveTab) => void;
}

export function BottomNav({ activeTab, savedCount, onSelectTab }: BottomNavProps) {
  const items: {
    id: ActiveTab;
    label: string;
    subtitle: string;
    icon: typeof Compass;
  }[] = [
    { id: 'home', label: 'الرئيسية', subtitle: 'اكتشاف المنتجات', icon: Compass },
    { id: 'categories', label: 'الأقسام', subtitle: 'تصفح التصنيفات', icon: Grid2x2 },
    { id: 'barter', label: 'المقايضة', subtitle: 'تبادل السلع', icon: ArrowLeftRight },
    { id: 'requests', label: 'الطلبات', subtitle: 'طلبات البحث', icon: SearchCheck },
    { id: 'saved', label: 'المحفوظات', subtitle: 'المفضلة وإعلاناتي', icon: Bookmark },
  ];

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 h-[62px] sm:h-[66px] bg-white/95 backdrop-blur-md border-t border-[#E5E8EC]"
      aria-label="شريط التنقل السفلي"
    >
      <div className="mx-auto grid h-full max-w-4xl grid-cols-5 items-center px-1 sm:px-4">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap px-1 ${
                isActive
                  ? 'text-[#047857]'
                  : 'text-[#525B68] hover:text-[#111827]'
              }`}
              title={`${item.label} — ${item.subtitle}`}
            >
              {isActive && (
                <span
                  className="absolute top-0 inset-x-4 sm:inset-x-8 h-[2px] rounded-b-full bg-[#047857]"
                  aria-hidden="true"
                />
              )}
              <span className="relative inline-flex items-center justify-center">
                <Icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.25 : 1.75} />
                {item.id === 'saved' && savedCount > 0 && (
                  <span className="mr-1 text-[10px] font-bold tabular-nums leading-none text-[#047857]">
                    {savedCount}
                  </span>
                )}
              </span>
              <span className={`text-[11px] sm:text-xs leading-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
              <span className="hidden sm:block text-[10px] leading-none text-[#64748B] truncate max-w-full">
                {item.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
