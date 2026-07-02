import { useState } from 'react';
import { Gauge, Maximize, Bookmark, Subtitles } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

const PlayerControls = ({ onBookmark, onFullscreen }) => {
  const [speed, setSpeed] = useState(1);
  const [subtitlesOn, setSubtitlesOn] = useState(false);

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#0B1120] border-t border-white/5">
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-white/5 transition-colors">
              <Gauge className="w-3.5 h-3.5" />
              {speed}x
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="bg-[#1E293B] border-white/10">
            {SPEEDS.map((s) => (
              <DropdownMenuItem
                key={s}
                onClick={() => setSpeed(s)}
                className={cn(
                  'text-slate-200 focus:bg-violet-600/20 focus:text-violet-300 cursor-pointer',
                  speed === s && 'text-violet-400'
                )}
              >
                {s}x {s === 1 && '(Normal)'}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <button
          onClick={() => setSubtitlesOn(!subtitlesOn)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors',
            subtitlesOn
              ? 'bg-violet-600/20 text-violet-300'
              : 'text-slate-300 hover:bg-white/5'
          )}
        >
          <Subtitles className="w-3.5 h-3.5" />
          Subtitles
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onBookmark}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-white/5 transition-colors"
        >
          <Bookmark className="w-3.5 h-3.5" />
          Bookmark
        </button>
        <button
          onClick={onFullscreen}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-white/5 transition-colors"
        >
          <Maximize className="w-3.5 h-3.5" />
          Fullscreen
        </button>
      </div>
    </div>
  );
};

export default PlayerControls;