import { motion } from 'framer-motion';
import { CheckCircle2, Circle, PlayCircle, HelpCircle, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

const TYPE_ICONS = {
  video: PlayCircle,
  quiz: HelpCircle,
  assignment: FileText,
};

const LessonItem = ({ lesson, isActive, onClick }) => {
  const TypeIcon = TYPE_ICONS[lesson.type] || PlayCircle;

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 2 }}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors group',
        isActive
          ? 'bg-violet-600/15 border border-violet-500/30'
          : 'hover:bg-white/5 border border-transparent'
      )}
    >
      {lesson.completed ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
      ) : (
        <Circle
          className={cn(
            'w-4 h-4 shrink-0',
            isActive ? 'text-violet-400' : 'text-slate-600'
          )}
        />
      )}

      <TypeIcon
        className={cn(
          'w-3.5 h-3.5 shrink-0',
          isActive ? 'text-violet-400' : 'text-slate-500'
        )}
      />

      <span
        className={cn(
          'flex-1 text-xs leading-snug',
          isActive
            ? 'text-white font-medium'
            : lesson.completed
            ? 'text-slate-400'
            : 'text-slate-300 group-hover:text-white'
        )}
      >
        {lesson.title}
      </span>

      <span className="text-[10px] text-slate-500 shrink-0">
        {lesson.duration}
      </span>
    </motion.button>
  );
};

export default LessonItem;