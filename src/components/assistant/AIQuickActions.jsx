import { FileText, Lightbulb, Layers, HelpCircle } from 'lucide-react';

const ACTIONS = [
  { id: 'summarize', label: 'Summarize lecture', icon: FileText },
  { id: 'explain', label: 'Explain simply', icon: Lightbulb },
  { id: 'flashcards', label: 'Make flashcards', icon: Layers },
  { id: 'quiz', label: 'Generate quiz', icon: HelpCircle },
];

const AIQuickActions = ({ onAction }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {ACTIONS.map((action) => (
        <button
          key={action.id}
          onClick={() => onAction(action.id, action.label)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 glass hover:border-violet-500/30 hover:text-violet-300 transition-colors"
        >
          <action.icon className="w-3.5 h-3.5" />
          {action.label}
        </button>
      ))}
    </div>
  );
};

export default AIQuickActions;