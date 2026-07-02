import { Star } from 'lucide-react';

const REVIEWS = [
  { id: 1, name: 'Wei Zhang', avatar: 'WZ', rating: 5, text: 'Best explanation of RAG I have found anywhere. The AI Tutor feature genuinely helped me understand edge cases.', time: '3 days ago' },
  { id: 2, name: 'Isabella Cruz', avatar: 'IC', rating: 5, text: 'Pacing is perfect and the assignments actually reinforce what you learn.', time: '1 week ago' },
  { id: 3, name: 'Omar Farouk', avatar: 'OF', rating: 4, text: 'Great content overall, wish there were more real-world case studies.', time: '2 weeks ago' },
];

const RATING_BREAKDOWN = [
  { stars: 5, pct: 78 },
  { stars: 4, pct: 15 },
  { stars: 3, pct: 5 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
];

const ReviewsTab = () => {
  return (
    <div className="space-y-6">
      <div className="glass-card p-5 flex flex-col md:flex-row gap-6">
        <div className="text-center md:border-r md:border-white/5 md:pr-6 shrink-0">
          <div className="text-4xl font-bold text-white mb-1">4.9</div>
          <div className="flex items-center justify-center gap-0.5 mb-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-xs text-slate-500">48,200 ratings</p>
        </div>
        <div className="flex-1 space-y-1.5">
          {RATING_BREAKDOWN.map((r) => (
            <div key={r.stars} className="flex items-center gap-3">
              <span className="text-xs text-slate-400 w-8">{r.stars} star</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full"
                  style={{ width: `${r.pct}%` }}
                />
              </div>
              <span className="text-xs text-slate-500 w-8">{r.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {REVIEWS.map((r) => (
        <div key={r.id} className="glass-card p-4">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-[11px] font-semibold text-white">
                {r.avatar}
              </div>
              <div>
                <div className="text-sm font-medium text-white">{r.name}</div>
                <div className="text-[11px] text-slate-500">{r.time}</div>
              </div>
            </div>
            <div className="flex items-center gap-0.5">
              {[...Array(r.rating)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-300">{r.text}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewsTab;