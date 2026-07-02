import { FileText, Download, Link2 } from 'lucide-react';

const RESOURCES = [
  { icon: FileText, name: 'Lecture Slides.pdf', size: '2.4 MB', type: 'pdf' },
  { icon: FileText, name: 'Code Examples.zip', size: '850 KB', type: 'zip' },
  { icon: Link2, name: 'Official Documentation', size: 'External link', type: 'link' },
  { icon: FileText, name: 'Cheat Sheet.pdf', size: '410 KB', type: 'pdf' },
];

const ResourcesTab = () => {
  return (
    <div className="space-y-2.5">
      {RESOURCES.map((r) => (
        <div
          key={r.name}
          className="glass-card p-4 flex items-center justify-between hover:border-violet-500/30 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-violet-600/15 flex items-center justify-center">
              <r.icon className="w-4 h-4 text-violet-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">{r.name}</div>
              <div className="text-xs text-slate-500">{r.size}</div>
            </div>
          </div>
          <Download className="w-4 h-4 text-slate-500 group-hover:text-violet-400 transition-colors" />
        </div>
      ))}
    </div>
  );
};

export default ResourcesTab;