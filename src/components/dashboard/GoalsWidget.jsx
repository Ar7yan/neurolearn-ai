import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

const GoalsWidget = ({ goals }) => {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-4 h-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">Goals</h3>
      </div>
      <div className="space-y-4">
        {goals.map((g) => (
          <div key={g.id}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-slate-300">{g.label}</span>
              <span className="text-xs font-semibold text-emerald-400">
                {g.progress}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${g.progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalsWidget;