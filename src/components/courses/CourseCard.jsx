import { motion } from 'framer-motion';
import { Star, Users, Clock, PlayCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const DIFFICULTY_STYLES = {
  Beginner: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  Intermediate: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  Advanced: 'bg-rose-500/15 text-rose-400 border-rose-500/20',
};

const formatStudents = (n) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
};

const CourseCard = ({ course, onClick }) => {
  const {
    title,
    instructor,
    difficulty,
    rating,
    students,
    duration,
    progress,
    tags,
    gradient,
    price,
  } = course;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={onClick}
      className="glass-card overflow-hidden cursor-pointer group flex flex-col h-full"
    >
      {/* Thumbnail */}
      <div
        className={cn(
          'relative h-40 bg-gradient-to-br flex items-center justify-center overflow-hidden',
          gradient
        )}
      >
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
        <PlayCircle className="w-12 h-12 text-white/80 group-hover:scale-110 group-hover:text-white transition-transform" />

        {/* Difficulty badge */}
        <span
          className={cn(
            'absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold border backdrop-blur-sm',
            DIFFICULTY_STYLES[difficulty]
          )}
        >
          {difficulty}
        </span>

        {/* Price badge */}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-bold bg-black/30 backdrop-blur-sm text-white">
          ${price}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-white leading-snug mb-1.5 line-clamp-2 min-h-[2.5rem]">
          {title}
        </h3>
        <p className="text-xs text-slate-400 mb-3">{instructor}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/5 text-slate-300 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-4 mt-auto">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-white font-medium">{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            <span>{formatStudents(students)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Progress bar (only if enrolled) */}
        {progress > 0 && (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-slate-400">Progress</span>
              <span className="text-[11px] font-semibold text-violet-400">
                {progress}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CourseCard;