import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-3 py-2 border border-cyan-500/30">
      <p className="text-xs text-slate-400 mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-white">
        {payload[0].value} min
      </p>
    </div>
  );
};

const WeeklyActivityChart = ({ data }) => {
  const maxIdx = data.reduce(
    (maxI, item, i, arr) => (item.minutes > arr[maxI].minutes ? i : maxI),
    0
  );

  return (
    <div className="glass-card p-5">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-white">Weekly Activity</h3>
        <p className="text-xs text-slate-500">Minutes studied per day</p>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <XAxis
            dataKey="day"
            stroke="#64748B"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => (
              <Cell
                key={i}
                fill={i === maxIdx ? '#06B6D4' : 'rgba(6, 182, 212, 0.3)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeeklyActivityChart;