import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, PlayCircle, HelpCircle, FileText, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

const TYPE_ICONS = { video: PlayCircle, quiz: HelpCircle, assignment: FileText };

const CurriculumPreview = ({ modules }) => {
  const [openId, setOpenId] = useState(modules?.[0]?.id);

  if (!modules) {
    return (
      <div className="glass-card p-6">
        <p className="text-sm text-slate-500">
          Curriculum details for this course aren't available yet.
        </p>
      </div>
    );
  }

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-semibold text-white">
          Course Curriculum
        </h3>
        <span className="text-xs text-slate-500">
          {modules.length} modules · {totalLessons} lessons
        </span>
      </div>

      <div className="space-y-2">
        {modules.map((module) => (
          <div
            key={module.id}
            className="rounded-lg border border-white/5 overflow-hidden"
          >
            <button
              onClick={() => setOpenId(openId === module.id ? null : module.id)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-sm font-medium text-white text-left">
                {module.title}
              </span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-slate-500 transition-transform shrink-0',
                  openId === module.id && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {openId === module.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-3 space-y-0.5">
                    {module.lessons.map((lesson) => {
                      const Icon = TYPE_ICONS[lesson.type] || PlayCircle;
                      return (
                        <div
                          key={lesson.id}
                          className="flex items-center gap-3 py-2 text-sm"
                        >
                          <Icon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          <span className="flex-1 text-slate-300">
                            {lesson.title}
                          </span>
                          {!lesson.completed && (
                            <Lock className="w-3 h-3 text-slate-600 shrink-0" />
                          )}
                          <span className="text-xs text-slate-500 shrink-0">
                            {lesson.duration}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurriculumPreview;