import { motion } from 'framer-motion';
import { MapPin, Calendar, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfileCard = ({ user, stats }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6"
    >
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shrink-0 glow-purple">
          {user.avatar}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h1 className="text-xl font-bold text-white font-[Space_Grotesk]">
                {user.name}
              </h1>
              <p className="text-sm text-violet-400">{user.role}</p>
            </div>
            <Link
              to="/settings"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 glass hover:text-white transition-colors shrink-0"
            >
              <Settings className="w-3.5 h-3.5" />
              Edit Profile
            </Link>
          </div>

          <p className="text-sm text-slate-400 leading-relaxed mb-4 max-w-lg">
            {user.bio}
          </p>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {user.location}
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Joined {user.joined}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5">
        {[
          { label: 'Enrolled', value: stats.coursesEnrolled },
          { label: 'Completed', value: stats.coursesCompleted },
          { label: 'Certificates', value: stats.certificatesEarned },
          { label: 'Hours', value: stats.totalHours },
        ].map((s) => (
          <div key={s.label} className="text-center sm:text-left">
            <div className="text-lg font-bold text-white font-[Space_Grotesk]">
              {s.value}
            </div>
            <div className="text-[11px] text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProfileCard;