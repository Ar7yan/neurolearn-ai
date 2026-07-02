import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

const QUESTIONS = [
  {
    id: 1,
    question: 'What does RAG stand for in the context of LLMs?',
    options: [
      'Random Access Generation',
      'Retrieval-Augmented Generation',
      'Rapid AI Grouping',
      'Recursive Answer Graph',
    ],
    correct: 1,
  },
  {
    id: 2,
    question: 'Which of these reduces hallucination risk the most?',
    options: [
      'Increasing model temperature',
      'Grounding responses in retrieved context',
      'Using a larger vocabulary',
      'Removing the system prompt',
    ],
    correct: 1,
  },
  {
    id: 3,
    question: 'What is typically stored in a vector database for RAG?',
    options: ['Raw text files', 'Embeddings', 'Model weights', 'User sessions'],
    correct: 1,
  },
];

const QuizTab = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const selectAnswer = (qId, optionIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const score = QUESTIONS.filter((q) => answers[q.id] === q.correct).length;
  const allAnswered = QUESTIONS.every((q) => answers[q.id] !== undefined);

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-5">
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-5 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-slate-400 mb-1">Your Score</p>
            <p className="text-2xl font-bold gradient-text font-[Space_Grotesk]">
              {score} / {QUESTIONS.length}
            </p>
          </div>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 glass hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake Quiz
          </button>
        </motion.div>
      )}

      {QUESTIONS.map((q, idx) => (
        <div key={q.id} className="glass-card p-5">
          <p className="text-sm font-medium text-white mb-4">
            {idx + 1}. {q.question}
          </p>
          <div className="space-y-2">
            {q.options.map((option, optIdx) => {
              const isSelected = answers[q.id] === optIdx;
              const isCorrect = optIdx === q.correct;
              let stateClass =
                'border-white/10 hover:border-white/20 text-slate-300';

              if (submitted) {
                if (isCorrect) {
                  stateClass = 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300';
                } else if (isSelected && !isCorrect) {
                  stateClass = 'border-rose-500/40 bg-rose-500/10 text-rose-300';
                }
              } else if (isSelected) {
                stateClass = 'border-violet-500/40 bg-violet-500/10 text-violet-300';
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => selectAnswer(q.id, optIdx)}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-2.5 rounded-lg border text-sm text-left transition-colors',
                    stateClass
                  )}
                >
                  {option}
                  {submitted && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {submitted && isSelected && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {!submitted && (
        <button
          onClick={() => setSubmitted(true)}
          disabled={!allAnswered}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Submit Quiz
        </button>
      )}
    </div>
  );
};

export default QuizTab;