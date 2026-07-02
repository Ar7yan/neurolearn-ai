import { ArrowUpDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

const SortDropdown = ({ value, onChange }) => {
  const activeLabel =
    SORT_OPTIONS.find((o) => o.value === value)?.label || 'Sort by';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card text-sm text-slate-200 hover:border-white/20 transition-colors">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          {activeLabel}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-[#1E293B] border-white/10">
        {SORT_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => onChange(option.value)}
            className="text-slate-200 focus:bg-violet-600/20 focus:text-violet-300 cursor-pointer"
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SortDropdown;