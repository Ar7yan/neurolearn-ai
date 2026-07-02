import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { CATEGORIES } from '@/utils/constants';

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];
const DURATIONS = [
  { label: 'Under 15h', value: 'short' },
  { label: '15h – 30h', value: 'medium' },
  { label: '30h+', value: 'long' },
];

const FilterChip = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={cn(
      'px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors',
      active
        ? 'bg-violet-600/20 border-violet-500/40 text-violet-300'
        : 'bg-transparent border-white/10 text-slate-400 hover:text-white hover:border-white/20'
    )}
  >
    {children}
  </button>
);

const FilterPanel = ({ filters, onChange }) => {
  const toggleCategory = (label) => {
    const next = filters.category === label ? null : label;
    onChange({ ...filters, category: next });
  };

  const toggleDifficulty = (level) => {
    const next = filters.difficulty === level ? null : level;
    onChange({ ...filters, difficulty: next });
  };

  const toggleDuration = (value) => {
    const next = filters.duration === value ? null : value;
    onChange({ ...filters, duration: next });
  };

  const clearAll = () => {
    onChange({ category: null, difficulty: null, duration: null });
  };

  const hasActiveFilters =
    filters.category || filters.difficulty || filters.duration;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="glass-card p-5 space-y-5"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-violet-400 hover:text-violet-300"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <p className="text-xs font-medium text-slate-400 mb-2.5">Category</p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.id}
              active={filters.category === c.label}
              onClick={() => toggleCategory(c.label)}
            >
              {c.label}
            </FilterChip>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <p className="text-xs font-medium text-slate-400 mb-2.5">Difficulty</p>
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map((d) => (
            <FilterChip
              key={d}
              active={filters.difficulty === d}
              onClick={() => toggleDifficulty(d)}
            >
              {d}
            </FilterChip>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <p className="text-xs font-medium text-slate-400 mb-2.5">Duration</p>
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((d) => (
            <FilterChip
              key={d.value}
              active={filters.duration === d.value}
              onClick={() => toggleDuration(d.value)}
            >
              {d.label}
            </FilterChip>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default FilterPanel;