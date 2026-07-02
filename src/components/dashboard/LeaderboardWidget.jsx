import { cn } from '@/lib/utils';

const LeaderboardWidget = ({ leaderboard }) => {
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Leaderboard</h3>
      <div className="space-y-2.5">
        {leaderboard.map((entry) => (
          <div
            key={entry.rank}
            className={cn(
              'flex items-center gap-3 p-2.5 rounded-lg',
              entry.isUser && 'bg-violet-600/10 border border-violet-500/20'
            )}
          >
            <span
              className={cn(
                'w-6 text-center text-xs font-bold',
                entry.rank === 1
                  ? 'text-amber-400'
                  : entry.rank === 2
                  ? 'text-slate-300'
                  : entry.rank === 3
                  ? 'text-orange-400'
                  : 'text-slate-500'
              )}
            >
              {entry.rank}
            </span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-[10px] font-semibold text-white">
              {entry.avatar}
            </div>
            <span
              className={cn(
                'flex-1 text-sm',
                entry.isUser ? 'text-white font-medium' : 'text-slate-300'
              )}
            >
              {entry.name}
            </span>
            <span className="text-xs text-slate-500">
              {entry.xp.toLocaleString()} XP
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaderboardWidget;