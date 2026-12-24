import { useState } from 'react';
import { CATEGORIES } from '../data/marketplaceSeed';
import { CategoryId } from '../types/marketplace';
import { CategoryIcon } from './CategoryIcon';

interface ProductVisualProps {
  src?: string;
  alt: string;
  category: CategoryId;
  className?: string;
}

const SURFACE_MAP: Record<CategoryId, { bg: string; icon: string; subtle: string }> = {
  phones: { bg: 'bg-[#EEF5F2]', icon: 'text-[#047857]', subtle: 'border-[#D8E7E0]' },
  vehicles: { bg: 'bg-[#F0F2F5]', icon: 'text-[#334155]', subtle: 'border-[#DFE3E8]' },
  realestate: { bg: 'bg-[#EDF5F4]', icon: 'text-[#0F766E]', subtle: 'border-[#D4E6E4]' },
  computers: { bg: 'bg-[#F1F2F4]', icon: 'text-[#27272A]', subtle: 'border-[#E1E3E7]' },
  furniture: { bg: 'bg-[#F3F2EF]', icon: 'text-[#57534E]', subtle: 'border-[#E4E1DB]' },
  watches: { bg: 'bg-[#F5F2EC]', icon: 'text-[#92400E]', subtle: 'border-[#E8E1D3]' },
  appliances: { bg: 'bg-[#EDF4F6]', icon: 'text-[#0E7490]', subtle: 'border-[#D5E4E8]' },
  services: { bg: 'bg-[#F1F1F2]', icon: 'text-[#404040]', subtle: 'border-[#DFDFE2]' },
};

export function ProductVisual({ src, alt, category, className = '' }: ProductVisualProps) {
  const [failed, setFailed] = useState(false);
  const categoryMeta = CATEGORIES.find((c) => c.id === category);
  const palette = SURFACE_MAP[category];

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2.5 ${palette.bg} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 border ${palette.subtle} ${palette.icon}`}>
          <CategoryIcon id={category} className="w-6 h-6" />
        </div>
        <span className="text-xs font-medium text-[#525B68]">
          {categoryMeta?.name ?? 'إعلان'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
      loading="lazy"
    />
  );
}
