import { Upload, Calendar, FileCheck } from 'lucide-react';

const AssignmentsTab = () => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-white mb-1">
            Build a Mini RAG Pipeline
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            Due in 7 days
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/20">
          Not Submitted
        </span>
      </div>

      <p className="text-sm text-slate-400 leading-relaxed mb-6">
        Using the concepts from this module, build a small retrieval-augmented
        generation pipeline that answers questions from a provided document
        set. Submit your source code and a short write-up explaining your
        design choices.
      </p>

      <div className="border-2 border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-violet-500/30 transition-colors cursor-pointer">
        <Upload className="w-8 h-8 text-slate-500 mb-3" />
        <p className="text-sm text-slate-300 mb-1">
          Drag & drop your files here
        </p>
        <p className="text-xs text-slate-500">or click to browse</p>
      </div>

      <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
        <FileCheck className="w-3.5 h-3.5" />
        Accepted formats: .zip, .pdf, .md
      </div>
    </div>
  );
};

export default AssignmentsTab;