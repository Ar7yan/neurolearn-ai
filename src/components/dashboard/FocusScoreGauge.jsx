import { motion } from 'framer-motion';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';

const FocusScoreGauge = ({ score }) => {
  const data = [{ value: score, fill: '#8B5CF6' }];

  return (
    <div className="glass-card p-5 flex flex-col items-center">
      <div className="w-full mb-2">
        <h3 className="text-sm font-semibold text-white">Focus Score</h3>
        <p className="text-xs text-slate-500">Based on session consistency</p>
      </div>
      <div className="relative w-full h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="70%"
            outerRadius="100%"
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar dataKey="value" cornerRadius={20} background={{ fill: 'rgba(255,255,255,0.05)' }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-3xl font-bold text-white font-[Space_Grotesk]"
          >
            {score}
          </motion.span>
          <span className="text-xs text-slate-500">out of 100</span>
        </div>
      </div>
    </div>
  );
};

export default FocusScoreGauge;