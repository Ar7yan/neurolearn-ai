import { motion } from 'framer-motion';

const SkillsSection = ({ skills }) => {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-white mb-5">Skills</h3>
      <div className="space-y-4">
        {skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm text-slate-300">{skill.name}</span>
              <span className="text-xs font-semibold text-violet-400">
                {skill.level}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;