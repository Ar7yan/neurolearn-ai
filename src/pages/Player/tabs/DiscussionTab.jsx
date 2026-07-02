import { useState } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, MessageSquare } from 'lucide-react';

const INITIAL_THREADS = [
  {
    id: 1,
    author: 'Ananya Rao',
    avatar: 'AR',
    time: '2 hours ago',
    text: 'Does RAG completely eliminate hallucinations, or just reduce them?',
    likes: 12,
    replies: 3,
  },
  {
    id: 2,
    author: 'Chris Bennett',
    avatar: 'CB',
    time: '5 hours ago',
    text: 'Great explanation of chunking strategies — the overlap diagram really helped it click for me.',
    likes: 27,
    replies: 5,
  },
];

const DiscussionTab = () => {
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [draft, setDraft] = useState('');

  const postThread = () => {
    if (!draft.trim()) return;
    setThreads([
      {
        id: Date.now(),
        author: 'You',
        avatar: 'Y',
        time: 'Just now',
        text: draft,
        likes: 0,
        replies: 0,
      },
      ...threads,
    ]);
    setDraft('');
  };

  return (
    <div className="space-y-4">
      <div className="glass-card p-4">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask a question or start a discussion..."
          rows={2}
          className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none resize-none"
        />
        <div className="flex justify-end">
          <button
            onClick={postThread}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 transition-opacity"
          >
            Post
          </button>
        </div>
      </div>

      {threads.map((t) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-[11px] font-semibold text-white">
              {t.avatar}
            </div>
            <div>
              <div className="text-sm font-medium text-white">{t.author}</div>
              <div className="text-[11px] text-slate-500">{t.time}</div>
            </div>
          </div>
          <p className="text-sm text-slate-300 mb-3">{t.text}</p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <button className="flex items-center gap-1.5 hover:text-violet-400 transition-colors">
              <ThumbsUp className="w-3.5 h-3.5" />
              {t.likes}
            </button>
            <button className="flex items-center gap-1.5 hover:text-violet-400 transition-colors">
              <MessageSquare className="w-3.5 h-3.5" />
              {t.replies} replies
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DiscussionTab;