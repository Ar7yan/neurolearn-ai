import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Users, Clock, PlayCircle, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import PreviewModal from './PreviewModal';

const DIFFICULTY_STYLES = {
  Beginner: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  Intermediate: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  Advanced: 'bg-rose-500/15 text-rose-400 border-rose-500/20',
};

const formatStudents = (n) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
};

const CourseHero = ({ course, previewYoutubeId }) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const weeklyEnrollment = Math.floor(course.students * 0.003) + 8;

  return (
    <section className="relative pt-32 pb-16 px-6 gradient-bg-animated overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-violet-600 top-0 -left-20 float" />
      <div className="bg-blob w-80 h-80 bg-cyan-500 bottom-0 -right-10 float-delayed" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
        {/* Left: info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span
            className={cn(
              'inline-block px-3 py-1 rounded-md text-xs font-semibold border mb-4',
              DIFFICULTY_STYLES[course.difficulty]
            )}
          >
            {course.difficulty}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight font-[Space_Grotesk]">
            {course.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 mb-5">
            {course.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-slate-300 border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300 mb-4">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-white">{course.rating}</span>
              <span className="text-slate-500">rating</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-slate-400" />
              {formatStudents(course.students)} students
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              {course.duration}
            </div>
          </div>

          <p className="text-sm text-slate-400 mb-4">
            Created by{' '}
            <span className="text-violet-400 font-medium">
              {course.instructor}
            </span>
          </p>

          {previewYoutubeId && (
            <button
              onClick={() => setPreviewOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 glass hover:border-violet-500/30 transition-colors w-fit"
            >
              <Eye className="w-4 h-4 text-violet-400" />
              Preview this course
            </button>
          )}
        </motion.div>

        {/* Right: enrollment card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card overflow-hidden lg:sticky lg:top-28 h-fit"
        >
          <button
            onClick={() => previewYoutubeId && setPreviewOpen(true)}
            className={cn(
              'w-full h-40 bg-gradient-to-br flex items-center justify-center relative group',
              course.gradient
            )}
          >
            <PlayCircle className="w-12 h-12 text-white/85 group-hover:scale-110 transition-transform" />
            {previewYoutubeId && (
              <span className="absolute bottom-3 left-3 px-2 py-1 rounded-md text-[10px] font-semibold bg-black/40 backdrop-blur-sm text-white">
                Watch Preview
              </span>
            )}
          </button>
          <div className="p-6">
            <div className="text-3xl font-bold text-white font-[Space_Grotesk] mb-1">
              ${course.price}
            </div>
            <p className="text-xs text-emerald-400 mb-4">
              🔥 {weeklyEnrollment} people enrolled this week
            </p>
            <button
              onClick={course.onEnroll}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 transition-opacity mb-3 glow-purple"
            >
              {course.progress > 0 ? 'Continue Learning' : 'Enroll Now'}
            </button>
            <button className="w-full py-3 rounded-xl text-sm font-semibold text-slate-200 glass hover:border-white/20 transition-colors">
              Add to Wishlist
            </button>

            <div className="mt-5 pt-5 border-t border-white/5 space-y-2 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Skill level</span>
                <span className="text-white">{course.difficulty}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration</span>
                <span className="text-white">{course.duration}</span>
              </div>
              <div className="flex justify-between">
                <span>Certificate</span>
                <span className="text-white">Included</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {previewYoutubeId && (
        <PreviewModal
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          youtubeId={previewYoutubeId}
          title={course.title}
        />
      )}
    </section>
  );
};

export default CourseHero;