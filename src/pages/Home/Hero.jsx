import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, PlayCircle } from 'lucide-react';
import { STATS } from '@/utils/constants';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

const Hero = () => {
  return (
    <section className="relative pt-40 pb-28 px-6 overflow-hidden gradient-bg-animated">
      {/* Floating gradient blobs */}
      <div className="bg-blob w-96 h-96 bg-violet-600 top-10 -left-20 float" />
      <div className="bg-blob w-96 h-96 bg-cyan-500 bottom-0 -right-20 float-delayed" />
      <div className="bg-blob w-72 h-72 bg-purple-500 top-1/2 left-1/2 -translate-x-1/2 opacity-20" />

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          {...fadeUp(0)}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span className="text-xs font-medium text-slate-300">
            Powered by AI · Built for the future of learning
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 font-[Space_Grotesk]"
        >
          Learn faster with your{' '}
          <span className="gradient-text">personal AI tutor</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeUp(0.2)}
          className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          NeuroLearn combines expert-led courses with an AI that explains,
          quizzes, and adapts to you — so you master skills in half the time.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.3)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <button className="group flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 transition-all glow-purple">
            Start Learning Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-200 glass hover:border-white/20 transition-colors">
            <PlayCircle className="w-4 h-4" />
            Watch Demo
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.4)}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="glass-card py-5 px-3">
              <div className="text-2xl md:text-3xl font-bold gradient-text font-[Space_Grotesk] mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;