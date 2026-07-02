import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const FAQS = [
  {
    q: 'Do I need any prior experience to take this course?',
    a: 'No prior experience is required for beginner-level courses. For intermediate and advanced courses, we recommend reviewing the prerequisites listed above before enrolling.',
  },
  {
    q: 'Will I get a certificate after completing this course?',
    a: 'Yes, you\'ll receive a verifiable certificate of completion once you finish all modules and pass the required quizzes.',
  },
  {
    q: 'Can I access the course on mobile devices?',
    a: 'Absolutely. NeuroLearn works seamlessly across desktop, tablet, and mobile so you can learn anywhere.',
  },
  {
    q: 'What if I\'m not satisfied with the course?',
    a: 'We offer a 30-day money-back guarantee, no questions asked.',
  },
];

const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="glass-card p-6">
      <h3 className="text-base font-semibold text-white mb-4">
        Frequently Asked Questions
      </h3>
      <div className="space-y-2">
        {FAQS.map((faq, i) => (
          <div key={i} className="rounded-lg border border-white/5 overflow-hidden">
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-sm font-medium text-white text-left pr-4">
                {faq.q}
              </span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-slate-500 transition-transform shrink-0',
                  openIdx === i && 'rotate-180'
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {openIdx === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-sm text-slate-400 leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;