import { CheckCircle2, Award, Clock, BarChart3 } from 'lucide-react';

const OverviewTab = ({ course }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-semibold text-white mb-2">
          About this course
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          This course takes you from foundational concepts to advanced,
          real-world application. Each module builds on the last, combining
          hands-on projects with AI-assisted learning tools to help you
          retain what you learn — not just watch it.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Clock, label: 'Total Duration', value: '32h 15m' },
          { icon: BarChart3, label: 'Skill Level', value: 'Advanced' },
          { icon: Award, label: 'Certificate', value: 'Included' },
          { icon: CheckCircle2, label: 'Modules', value: course?.modules?.length || 0 },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-4">
            <stat.icon className="w-4 h-4 text-violet-400 mb-2" />
            <div className="text-sm font-semibold text-white">
              {stat.value}
            </div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-base font-semibold text-white mb-3">
          What you'll learn
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {[
            'Build production-grade AI applications',
            'Design and implement RAG pipelines',
            'Fine-tune models for specific use cases',
            'Deploy and monitor AI systems at scale',
            'Apply prompt engineering best practices',
            'Understand LLM architecture deeply',
          ].map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-sm text-slate-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;