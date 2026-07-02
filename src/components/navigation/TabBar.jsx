import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const TabBar = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="flex items-center gap-1 overflow-x-auto border-b border-white/5 pb-0 scrollbar-hide">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'relative px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors',
            activeTab === tab.id
              ? 'text-white'
              : 'text-slate-500 hover:text-slate-300'
          )}
        >
          {tab.label}
          {activeTab === tab.id && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full"
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default TabBar;