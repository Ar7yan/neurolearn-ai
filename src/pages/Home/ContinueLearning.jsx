import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, ArrowRight } from 'lucide-react';
import coursesData from '@/data/courses.json';

const ContinueLearning = () => {
  const navigate = useNavigate();
  const inProgress = coursesData.filter((c) => c.progress > 0);

  if (inProgress.length === 0) return null;

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold font-[Space_Grotesk]">
            Continue <span className="gradient-text">Learning</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {inProgress.map((course, i) => (
            <motion.button
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              onClick={() => navigate(`/player/${course.id}`)}
              className="glass-card overflow-hidden text-left group"
            >
              <div
                className={`h-28 bg-gradient-to-br ${course.gradient} flex items-center justify-center relative`}
              >
                <PlayCircle className="w-9 h-9 text-white/85 group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-white mb-2 line-clamp-1">
                  {course.title}
                </h3>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {course.progress}% complete
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-violet-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContinueLearning;