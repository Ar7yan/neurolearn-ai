import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import courseContent from '@/data/courseContent.json';
import ModuleSidebar from '@/components/player/ModuleSidebar';
import VideoPlayer from '@/components/player/VideoPlayer';
import TabBar from '@/components/navigation/TabBar';

import OverviewTab from './tabs/OverviewTab';
import NotesTab from './tabs/NotesTab';
import ResourcesTab from './tabs/ResourcesTab';
import AITutorTab from './tabs/AITutorTab';
import QuizTab from './tabs/QuizTab';
import AssignmentsTab from './tabs/AssignmentsTab';
import DiscussionTab from './tabs/DiscussionTab';
import TranscriptTab from './tabs/TranscriptTab';
import ReviewsTab from './tabs/ReviewsTab';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'notes', label: 'Notes' },
  { id: 'resources', label: 'Resources' },
  { id: 'ai-tutor', label: 'AI Tutor' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'assignments', label: 'Assignments' },
  { id: 'discussion', label: 'Discussion' },
  { id: 'transcript', label: 'Transcript' },
  { id: 'reviews', label: 'Reviews' },
];

const Player = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const course = courseContent[courseId];

  const [modules, setModules] = useState(course?.modules || []);

  const [activeModuleId, setActiveModuleId] = useState(
    course?.modules?.[0]?.id
  );
  const [activeLesson, setActiveLesson] = useState(() => {
    const firstIncomplete = course?.modules
      ?.flatMap((m) => m.lessons)
      .find((l) => !l.completed && l.type === 'video');
    return firstIncomplete || course?.modules?.[0]?.lessons?.[0];
  });

  const handleLessonSelect = (moduleId, lesson) => {
    setActiveModuleId(moduleId);
    setActiveLesson(lesson);
  };

  const handleLessonComplete = (lessonId) => {
    setModules((prevModules) =>
      prevModules.map((mod) => ({
        ...mod,
        lessons: mod.lessons.map((l) =>
          l.id === lessonId ? { ...l, completed: true } : l
        ),
      }))
    );
    setActiveLesson((prev) =>
      prev?.id === lessonId ? { ...prev, completed: true } : prev
    );
  };

  if (!course) {
    return (
      <div className="pt-40 text-center">
        <p className="text-slate-400 mb-4">
          This course doesn't have player content configured yet.
        </p>
        <Link to="/explore" className="text-violet-400 hover:text-violet-300 text-sm">
          ← Back to Explore
        </Link>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab course={course} />;
      case 'notes':
        return <NotesTab lessonId={activeLesson?.id} />;
      case 'resources':
        return <ResourcesTab />;
      case 'ai-tutor':
        return <AITutorTab lessonTitle={activeLesson?.title} />;
      case 'quiz':
        return <QuizTab />;
      case 'assignments':
        return <AssignmentsTab />;
      case 'discussion':
        return <DiscussionTab />;
      case 'transcript':
        return <TranscriptTab />;
      case 'reviews':
        return <ReviewsTab />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] -mt-[1px]">
      {/* Sub-header */}
      <div className="sticky top-0 z-30 bg-[#0B1120]/90 backdrop-blur-md border-b border-white/5 px-4 py-3 flex items-center justify-between mt-20">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => navigate(`/course/${courseId}`)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h1 className="text-sm font-semibold text-white truncate">
            {course.title}
          </h1>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors shrink-0"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="w-4 h-4" />
          ) : (
            <PanelLeftOpen className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Main layout: sidebar + player */}
      <div className="flex" style={{ minHeight: 'calc(100vh - 116px)' }}>
        {sidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="shrink-0 overflow-hidden"
          >
            <div className="w-80 h-full">
              <ModuleSidebar
                modules={modules}
                activeLessonId={activeLesson?.id}
                onLessonSelect={handleLessonSelect}
              />
            </div>
          </motion.aside>
        )}

        <div className="flex-1 p-4 md:p-6 min-w-0">
          <VideoPlayer
            lesson={activeLesson}
            onLessonComplete={handleLessonComplete}
          />

          <div className="mt-6 mb-6">
            <h2 className="text-lg font-semibold text-white mb-1">
              {activeLesson?.title}
            </h2>
            <p className="text-sm text-slate-400">
              {course.title} · {activeLesson?.duration}
            </p>
          </div>

          <TabBar tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />

          <div className="mt-6">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {renderTabContent()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;