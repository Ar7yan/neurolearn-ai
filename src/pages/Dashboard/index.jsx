import { motion } from 'framer-motion';
import { Clock, CheckCircle2, Flame, GraduationCap } from 'lucide-react';
import analytics from '@/data/analytics.json';

import StatCard from '@/components/dashboard/StatCard';
import ProgressChart from '@/components/dashboard/ProgressChart';
import WeeklyActivityChart from '@/components/dashboard/WeeklyActivityChart';
import FocusScoreGauge from '@/components/dashboard/FocusScoreGauge';
import PerformanceBreakdown from '@/components/analytics/BarChartCard';
import AchievementsWidget from '@/components/dashboard/AchievementsWidget';
import LeaderboardWidget from '@/components/dashboard/LeaderboardWidget';
import AIRecommendationsWidget from '@/components/dashboard/AIRecommendationsWidget';
import GoalsWidget from '@/components/dashboard/GoalsWidget';

const Dashboard = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 font-[Space_Grotesk]">
            Your <span className="gradient-text">Analytics</span>
          </h1>
          <p className="text-slate-400">
            Track your learning journey and progress
          </p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            icon={Clock}
            label="Total Hours Learned"
            value={analytics.stats.totalHours}
            suffix="h"
            accent="violet"
            delay={0}
          />
          <StatCard
            icon={CheckCircle2}
            label="Completion Rate"
            value={analytics.stats.completionRate}
            suffix="%"
            accent="cyan"
            delay={0.05}
          />
          <StatCard
            icon={Flame}
            label="Learning Streak"
            value={analytics.stats.learningStreak}
            suffix=" days"
            accent="amber"
            delay={0.1}
          />
          <StatCard
            icon={GraduationCap}
            label="Courses Completed"
            value={analytics.stats.coursesCompleted}
            accent="green"
            delay={0.15}
          />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
          <div className="lg:col-span-2">
            <ProgressChart data={analytics.learningProgress} />
          </div>
          <FocusScoreGauge score={analytics.focusScore} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          <WeeklyActivityChart data={analytics.weeklyActivity} />
          <PerformanceBreakdown data={analytics.performance} />
        </div>

        {/* Widgets row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <AchievementsWidget achievements={analytics.achievements} />
          <LeaderboardWidget leaderboard={analytics.leaderboard} />
          <AIRecommendationsWidget />
          <GoalsWidget goals={analytics.goals} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;