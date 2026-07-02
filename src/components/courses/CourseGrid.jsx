import { motion } from 'framer-motion';
import CourseCard from './CourseCard';
import { SearchX } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const CourseGrid = ({ courses, onCourseClick }) => {
  if (courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-5">
          <SearchX className="w-7 h-7 text-slate-500" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-1.5">
          No courses found
        </h3>
        <p className="text-sm text-slate-400 max-w-sm">
          Try adjusting your filters or search terms to find what you're
          looking for.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
    >
      {courses.map((course) => (
        <motion.div key={course.id} variants={itemVariants} layout>
          <CourseCard
            course={course}
            onClick={() => onCourseClick?.(course)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default CourseGrid;