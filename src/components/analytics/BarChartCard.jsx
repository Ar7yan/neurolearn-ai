const PerformanceBreakdown = ({ data }) => {
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white mb-5">Performance Breakdown</h3>
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.subject}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-slate-300">{item.subject}</span>
              <span className="text-xs font-semibold text-white">{item.score}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500"
                style={{ width: `${item.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceBreakdown;