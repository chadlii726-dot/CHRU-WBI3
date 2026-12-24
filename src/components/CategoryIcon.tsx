import {
  Armchair,
  Building2,
  Car,
  Laptop,
  Refrigerator,
  Smartphone,
  Watch,
  Wrench,
} from 'lucide-react';
import { CategoryId } from '../types/marketplace';

interface CategoryIconProps {
  id: CategoryId;
  className?: string;
}

export function CategoryIcon({ id, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (id) {
    case 'phones':
      return <Smartphone className={className} strokeWidth={1.75} />;
    case 'vehicles':
      return <Car className={className} strokeWidth={1.75} />;
    case 'realestate':
      return <Building2 className={className} strokeWidth={1.75} />;
    case 'computers':
      return <Laptop className={className} strokeWidth={1.75} />;
    case 'furniture':
      return <Armchair className={className} strokeWidth={1.75} />;
    case 'watches':
      return <Watch className={className} strokeWidth={1.75} />;
    case 'appliances':
      return <Refrigerator className={className} strokeWidth={1.75} />;
    case 'services':
      return <Wrench className={className} strokeWidth={1.75} />;
  }
}
