import { Camera, Video, Heart, Baby } from 'lucide-react';
import { MaternityIcon } from './MaternityIcon';
import type { CategoryKey } from '../types';

interface CategoryBarProps {
  onSelectCategory: (category: CategoryKey) => void;
  maternityIconUrl?: string;
}

const CATEGORIES: { key: CategoryKey; label: string; icon: typeof Camera }[] = [
  { key: 'wedding-photography', label: 'Wedding\nPhotography', icon: Camera },
  { key: 'wedding-films', label: 'Wedding\nFilms', icon: Video },
  { key: 'pre-post-wedding', label: 'Pre & Post\nWedding', icon: Heart },
  { key: 'newborn', label: 'Newborn', icon: Baby },
  { key: 'maternity', label: 'Maternity', icon: MaternityIcon as typeof Camera },
];

export function CategoryBar({ onSelectCategory, maternityIconUrl }: CategoryBarProps) {
  return (
    <div id="services" className="relative z-30 max-w-6xl mx-auto px-4 sm:px-8 -mt-10 sm:-mt-16 scroll-mt-24">
      <div className="bg-[#F7F5F0] rounded-2xl shadow-[0_18px_45px_rgba(28,27,21,0.14)] border border-[#E4DEC9] overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-[#DED7C7]">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const useCustomMaternity = cat.key === 'maternity' && Boolean(maternityIconUrl);
            return (
              <button
                key={cat.key}
                onClick={() => onSelectCategory(cat.key)}
                className="group flex flex-col items-center justify-center py-4 px-2.5 sm:py-7 sm:px-3 hover:bg-[#EFEAE0] active:bg-[#E7E0D3] transition-colors cursor-pointer last:col-span-2 sm:last:col-span-1"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#1C1B15] group-hover:text-[#9A7A38] group-hover:scale-110 transition-all mb-1.5 sm:mb-2.5">
                  {useCustomMaternity ? (
                    <img
                      src={maternityIconUrl}
                      alt="Maternity icon"
                      className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                    />
                  ) : (
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.35]" />
                  )}
                </div>
                <span className="text-[12px] sm:text-sm font-medium text-[#1C1B15] text-center leading-tight whitespace-pre-line">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
