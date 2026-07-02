import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Palette,
  Bell,
  User,
  BookOpen,
  Sparkles,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import SettingsSection from './SettingsSection';
import SettingRow from './SettingRow';

const THEMES = [
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'system', label: 'System', icon: Monitor },
];

const Settings = () => {
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weeklyDigest: false,
    courseReminders: true,
  });
  const [learningPrefs, setLearningPrefs] = useState({
    autoplay: true,
    subtitlesDefault: false,
    playbackSpeed: true,
  });
  const [aiPrefs, setAiPrefs] = useState({
    proactiveHints: true,
    autoQuiz: false,
    autoSummarize: true,
  });

  const [name, setName] = useState('Aryan Pratap Singh');
  const [email, setEmail] = useState('aryan@example.com');

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 font-[Space_Grotesk]">
            Settings
          </h1>
          <p className="text-slate-400">
            Manage your account, preferences, and AI experience
          </p>
        </motion.div>

        <div className="space-y-5">
          {/* Theme */}
          <SettingsSection
            icon={Palette}
            title="Appearance"
            description="Customize how NeuroLearn looks on your device"
            delay={0}
          >
            <div className="grid grid-cols-3 gap-3">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={cn(
                    'flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors',
                    theme === t.id
                      ? 'bg-violet-600/15 border-violet-500/40'
                      : 'bg-white/[0.02] border-white/5 hover:border-white/15'
                  )}
                >
                  <t.icon
                    className={cn(
                      'w-4.5 h-4.5',
                      theme === t.id ? 'text-violet-400' : 'text-slate-500'
                    )}
                  />
                  <span
                    className={cn(
                      'text-xs font-medium',
                      theme === t.id ? 'text-white' : 'text-slate-400'
                    )}
                  >
                    {t.label}
                  </span>
                </button>
              ))}
            </div>
          </SettingsSection>

          {/* Profile settings */}
          <SettingsSection
            icon={User}
            title="Profile"
            description="Update your personal information"
            delay={0.05}
          >
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500 mb-1.5 block">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500/40 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1.5 block">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500/40 transition-colors"
                />
              </div>
              <button className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 transition-opacity">
                Save Changes
              </button>
            </div>
          </SettingsSection>

          {/* Notifications */}
          <SettingsSection
            icon={Bell}
            title="Notifications"
            description="Choose what you want to be notified about"
            delay={0.1}
          >
            <SettingRow
              label="Email notifications"
              description="Receive updates via email"
              checked={notifications.email}
              onChange={(v) =>
                setNotifications((p) => ({ ...p, email: v }))
              }
            />
            <SettingRow
              label="Push notifications"
              description="Get notified on your device"
              checked={notifications.push}
              onChange={(v) => setNotifications((p) => ({ ...p, push: v }))}
            />
            <SettingRow
              label="Weekly digest"
              description="A summary of your progress every week"
              checked={notifications.weeklyDigest}
              onChange={(v) =>
                setNotifications((p) => ({ ...p, weeklyDigest: v }))
              }
            />
            <SettingRow
              label="Course reminders"
              description="Reminders to continue unfinished courses"
              checked={notifications.courseReminders}
              onChange={(v) =>
                setNotifications((p) => ({ ...p, courseReminders: v }))
              }
            />
          </SettingsSection>

          {/* Learning preferences */}
          <SettingsSection
            icon={BookOpen}
            title="Learning Preferences"
            description="Control your default video and lesson behavior"
            delay={0.15}
          >
            <SettingRow
              label="Autoplay next lesson"
              checked={learningPrefs.autoplay}
              onChange={(v) =>
                setLearningPrefs((p) => ({ ...p, autoplay: v }))
              }
            />
            <SettingRow
              label="Subtitles on by default"
              checked={learningPrefs.subtitlesDefault}
              onChange={(v) =>
                setLearningPrefs((p) => ({ ...p, subtitlesDefault: v }))
              }
            />
            <SettingRow
              label="Remember playback speed"
              checked={learningPrefs.playbackSpeed}
              onChange={(v) =>
                setLearningPrefs((p) => ({ ...p, playbackSpeed: v }))
              }
            />
          </SettingsSection>

          {/* AI preferences */}
          <SettingsSection
            icon={Sparkles}
            title="AI Preferences"
            description="Control how the AI Tutor assists you"
            delay={0.2}
          >
            <SettingRow
              label="Proactive hints"
              description="AI suggests help when you seem stuck"
              checked={aiPrefs.proactiveHints}
              onChange={(v) => setAiPrefs((p) => ({ ...p, proactiveHints: v }))}
            />
            <SettingRow
              label="Auto-generate quiz after lessons"
              checked={aiPrefs.autoQuiz}
              onChange={(v) => setAiPrefs((p) => ({ ...p, autoQuiz: v }))}
            />
            <SettingRow
              label="Auto-summarize lectures"
              checked={aiPrefs.autoSummarize}
              onChange={(v) =>
                setAiPrefs((p) => ({ ...p, autoSummarize: v }))
              }
            />
          </SettingsSection>
        </div>
      </div>
    </div>
  );
};

export default Settings;