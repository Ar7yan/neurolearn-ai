import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import LessonItem from './LessonItem';
import { cn } from '@/lib/utils';

const ModuleSidebar = ({ modules, activeLessonId, onLessonSelect }) => {
  const [openModules, setOpenModules] = useState(() =>
    modules.reduce((acc, m) => ({ ...acc, [m.id]: true }), {})
  );
  const [search, setSearch] = useState('');

  const toggleModule = (id) => {
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = modules.reduce(
    (sum, m) => sum + m.lessons.filter((l) => l.completed).length,
    0
  );
  const progressPct = Math.round((completedLessons / totalLessons) * 100);

  const filterLessons = (lessons) => {
    if (!search.trim()) return lessons;
    return lessons.filter((l) =>
      l.title.toLowerCase().includes(search.toLowerCase())
    );
  };

  return (
    <div className="h-full flex flex-col bg-[#111827] border-r border-white/5">
      {/* Progress header */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400">
            Course Progress
          </span>
          <span className="text-xs font-semibold text-violet-400">
            {progressPct}%
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden mb-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
          />
        </div>

        {/* Lesson search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search lessons..."
            className="w-full bg-white/5 border border-white/5 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500/40"
          />
        </div>
      </div>

      {/* Modules list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {modules.map((module) => {
          const visibleLessons = filterLessons(module.lessons);
          if (search.trim() && visibleLessons.length === 0) return null;

          return (
            <div key={module.id} className="mb-1">
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <span className="text-xs font-semibold text-slate-200 text-left">
                  {module.title}
                </span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 text-slate-500 transition-transform shrink-0',
                    openModules[module.id] && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {(openModules[module.id] || search.trim()) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="pl-2 pt-1 space-y-0.5">
                      {visibleLessons.map((lesson) => (
                        <LessonItem
                          key={lesson.id}
                          lesson={lesson}
                          isActive={lesson.id === activeLessonId}
                          onClick={() => onLessonSelect(module.id, lesson)}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ModuleSidebar;