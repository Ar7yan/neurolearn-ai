import { motion } from 'framer-motion';
import { Sparkles, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const AIMessageBubble = ({ role, content }) => {
  const isUser = role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('flex gap-3', isUser && 'flex-row-reverse')}
    >
      <div
        className={cn(
          'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5',
          isUser
            ? 'bg-white/10'
            : 'bg-gradient-to-br from-violet-500 to-purple-600'
        )}
      >
        {isUser ? (
          <User className="w-3.5 h-3.5 text-slate-300" />
        ) : (
          <Sparkles className="w-3.5 h-3.5 text-white" />
        )}
      </div>

      <div
        className={cn(
          'max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed',
          isUser
            ? 'bg-violet-600/20 text-slate-100 border border-violet-500/20'
            : 'glass-card text-slate-200'
        )}
      >
        {content}
      </div>
    </motion.div>
  );
};

export default AIMessageBubble;