import { Sparkles, ArrowRight } from 'lucide-react';

const RECOMMENDATIONS = [
  { id: 1, title: 'Advanced RAG Techniques', reason: 'Based on your AI Bootcamp progress' },
  { id: 2, title: 'System Design Case Studies', reason: 'You excel at architecture concepts' },
];

const AIRecommendationsWidget = () => {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-violet-400" />
        <h3 className="text-sm font-semibold text-white">AI Recommendations</h3>
      </div>
      <div className="space-y-2.5">
        {RECOMMENDATIONS.map((r) => (
          <button
            key={r.id}
            className="w-full flex items-center justify-between p-3 rounded-lg bg-white/[0.02] hover:bg-white/5 border border-white/5 hover:border-violet-500/20 transition-colors text-left group"
          >
            <div>
              <div className="text-sm font-medium text-white mb-0.5">
                {r.title}
              </div>
              <div className="text-[11px] text-slate-500">{r.reason}</div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default AIRecommendationsWidget;