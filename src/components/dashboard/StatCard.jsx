import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value, suffix = '', accent = 'violet', delay = 0 }) => {
  const accentClasses = {
    violet: 'from-violet-500/20 to-purple-600/20 border-violet-500/20 text-violet-400',
    cyan: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/20 text-cyan-400',
    green: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/20 text-emerald-400',
    amber: 'from-amber-500/20 to-orange-600/20 border-amber-500/20 text-amber-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="glass-card p-5"
    >
      <div
        className={`w-10 h-10 rounded-xl bg-gradient-to-br border flex items-center justify-center mb-4 ${accentClasses[accent]}`}
      >
        <Icon className="w-4.5 h-4.5" />
      </div>
      <div className="text-2xl font-bold text-white font-[Space_Grotesk] mb-1">
        {value}
        <span className="text-sm text-slate-400 ml-0.5">{suffix}</span>
      </div>
      <div className="text-xs text-slate-500">{label}</div>
    </motion.div>
  );
};

export default StatCard;