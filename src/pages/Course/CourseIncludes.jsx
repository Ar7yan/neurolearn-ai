import { Infinity as InfinityIcon, Award, Smartphone, Download, MessageCircle, RotateCcw } from 'lucide-react';

const INCLUDES = [
  { icon: InfinityIcon, label: 'Lifetime access' },
  { icon: Award, label: 'Certificate of completion' },
  { icon: Smartphone, label: 'Access on mobile & desktop' },
  { icon: Download, label: 'Downloadable resources' },
  { icon: MessageCircle, label: 'AI Tutor support' },
  { icon: RotateCcw, label: '30-day money-back guarantee' },
];

const CourseIncludes = () => {
  return (
    <div className="glass-card p-6">
      <h3 className="text-base font-semibold text-white mb-4">
        This course includes
      </h3>
      <div className="space-y-3">
        {INCLUDES.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <item.icon className="w-4 h-4 text-violet-400 shrink-0" />
            <span className="text-sm text-slate-300">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseIncludes;