import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { CATEGORIES } from '@/utils/constants';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
};

const Categories = () => {
  return (
    <section className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-medium text-cyan-400 mb-4">
            Explore Topics
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 font-[Space_Grotesk]">
            Master skills that{' '}
            <span className="gradient-text">matter today</span>
          </h2>
          <p className="text-slate-400 text-lg">
            From foundational concepts to cutting-edge AI — pick your path.
          </p>
        </motion.div>

        {/* Category grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-5"
        >
          {CATEGORIES.map((category) => {
            const Icon = Icons[category.icon] || Icons.Sparkles;
            return (
              <motion.button
                key={category.id}
                variants={itemVariants}
                whileHover={{ y: -4, borderColor: 'rgba(139, 92, 246, 0.4)' }}
                className="group relative glass-card p-6 flex flex-col items-center text-center gap-4 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-5.5 h-5.5 text-cyan-400" />
                </div>
                <span className="text-sm font-semibold text-white">
                  {category.label}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;