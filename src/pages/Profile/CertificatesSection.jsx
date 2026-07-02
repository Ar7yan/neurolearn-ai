import { motion } from 'framer-motion';
import { Award, Download } from 'lucide-react';

const CertificatesSection = ({ certificates }) => {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-white mb-5">Certificates</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="rounded-xl overflow-hidden border border-white/5 hover:border-violet-500/30 transition-colors group"
          >
            <div
              className={`h-24 bg-gradient-to-br ${cert.gradient} flex items-center justify-center relative`}
            >
              <Award className="w-8 h-8 text-white/90" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>
            <div className="p-4 bg-white/[0.02]">
              <h4 className="text-sm font-semibold text-white mb-1 leading-snug">
                {cert.title}
              </h4>
              <p className="text-xs text-slate-500 mb-3">
                {cert.instructor} · {cert.issuedDate}
              </p>
              <button className="flex items-center gap-1.5 text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors">
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CertificatesSection;