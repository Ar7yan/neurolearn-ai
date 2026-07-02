import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, PlayCircle } from 'lucide-react';
import coursesData from '@/data/courses.json';

const RelatedCourses = ({ currentCourseId, category }) => {
  const navigate = useNavigate();
  const related = coursesData
    .filter((c) => c.category === category && c.id !== currentCourseId)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-5 font-[Space_Grotesk]">
        Related Courses
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {related.map((course, i) => (
          <motion.button
            key={course.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            onClick={() => navigate(`/course/${course.id}`)}
            className="glass-card overflow-hidden text-left group"
          >
            <div
              className={`h-32 bg-gradient-to-br ${course.gradient} flex items-center justify-center`}
            >
              <PlayCircle className="w-9 h-9 text-white/85 group-hover:scale-110 transition-transform" />
            </div>
            <div className="p-4">
              <h4 className="text-sm font-semibold text-white mb-2 line-clamp-2">
                {course.title}
              </h4>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {course.rating}
                </div>
                <span>${course.price}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default RelatedCourses;