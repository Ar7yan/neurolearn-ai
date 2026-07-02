import { useState } from 'react';
import { Search } from 'lucide-react';

const TRANSCRIPT = [
  { time: '00:00', text: "Welcome back. In this lesson, we're going to look at how retrieval-augmented generation actually works under the hood." },
  { time: '00:45', text: 'The core idea is simple: instead of relying purely on what the model memorized during training, we give it access to an external knowledge source.' },
  { time: '01:30', text: 'This external source is usually a vector database, storing embeddings of your documents.' },
  { time: '02:15', text: "When a user asks a question, we first embed that query and search for the most semantically similar chunks." },
  { time: '03:00', text: 'Those chunks get injected into the prompt as context before the model generates its final answer.' },
];

const TranscriptTab = () => {
  const [search, setSearch] = useState('');

  const filtered = TRANSCRIPT.filter((line) =>
    line.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search transcript..."
          className="w-full glass-card rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        {filtered.map((line, i) => (
          <div
            key={i}
            className="flex gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <span className="text-xs font-mono text-violet-400 shrink-0 pt-0.5">
              {line.time}
            </span>
            <p className="text-sm text-slate-300 group-hover:text-white transition-colors">
              {line.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TranscriptTab;