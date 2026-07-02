import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Clock } from 'lucide-react';
import { toast } from 'sonner';

const NotesTab = ({ lessonId }) => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      text: 'Remember: RAG combines retrieval with generation — key for reducing hallucinations.',
      timestamp: '04:12',
    },
  ]);
  const [draft, setDraft] = useState('');

  const addNote = () => {
    if (!draft.trim()) return;
    setNotes([
      { id: Date.now(), text: draft, timestamp: '00:00' },
      ...notes,
    ]);
    setDraft('');
    toast.success('Note saved');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="glass-card p-4">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a note about this lesson..."
          rows={3}
          className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none resize-none"
        />
        <div className="flex justify-end">
          <button
            onClick={addNote}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 transition-opacity"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Note
          </button>
        </div>
      </div>

      <AnimatePresence>
        {notes.map((note) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card p-4 flex items-start justify-between gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-1.5 text-xs text-violet-400">
                <Clock className="w-3 h-3" />
                {note.timestamp}
              </div>
              <p className="text-sm text-slate-300">{note.text}</p>
            </div>
            <button
              onClick={() => deleteNote(note.id)}
              className="text-slate-500 hover:text-rose-400 transition-colors shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>

      {notes.length === 0 && (
        <p className="text-sm text-slate-500 text-center py-8">
          No notes yet for this lesson.
        </p>
      )}
    </div>
  );
};

export default NotesTab;