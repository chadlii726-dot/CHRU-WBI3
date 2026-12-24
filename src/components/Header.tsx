
import { Plus, UserRound } from 'lucide-react';
import { ActiveTab } from '../types/marketplace';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenAdd: () => void;
  onOpenAuth: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'categories', label: 'الأقسام' },
  { id: 'stores', label: 'المتاجر' },
  { id: 'barter', label: 'المقايضة' },
  { id: 'requests', label: 'الطلبات' },
];

export function Header({
  activeTab,
  onSelectTab,
  onOpenAdd,
  onOpenAuth,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-[54px] md:h-[64px] bg-white/95 backdrop-blur-md border-b border-[#E5E8EC]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 md:gap-8 px-3 md:px-6">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="cursor-pointer rounded-lg py-1 transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
          aria-label="CHRI W BI3 الرئيسية"
        >
          <Logo />
        </button>

        <nav className="hidden lg:flex items-center gap-7" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#047857]'
                    : 'text-[#525B68] hover:text-[#111827]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#047857]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex h-[40px] md:h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#047857] px-2.5 md:px-4 text-xs md:text-sm font-semibold text-[#047857] transition-colors hover:bg-emerald-50 whitespace-nowrap cursor-pointer"
          >
            <UserRound className="w-4 h-4 shrink-0" />
            <span>حسابي</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdd}
            className="inline-flex h-[40px] md:h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#047857] px-2.5 md:px-4 text-xs md:text-sm font-semibold text-white transition-colors hover:bg-[#065F46] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" strokeWidth={2.5} />
            <span>أضف إعلان</span>
          </button>
        </div>
      </div>
    </header>
  );
}
