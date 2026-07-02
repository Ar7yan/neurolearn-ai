import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

const AchievementsWidget = ({ achievements }) => {
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Achievements</h3>
      <div className="grid grid-cols-2 gap-3">
        {achievements.map((a) => {
          const Icon = Icons[a.icon] || Icons.Award;
          return (
            <div
              key={a.id}
              className={cn(
                'flex flex-col items-center text-center gap-2 p-3 rounded-xl border',
                a.unlocked
                  ? 'bg-violet-600/10 border-violet-500/20'
                  : 'bg-white/[0.02] border-white/5 opacity-40'
              )}
            >
              <div
                className={cn(
                  'w-9 h-9 rounded-lg flex items-center justify-center',
                  a.unlocked ? 'bg-violet-600/20 text-violet-400' : 'bg-white/5 text-slate-600'
                )}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[11px] text-slate-300 leading-tight">
                {a.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsWidget;