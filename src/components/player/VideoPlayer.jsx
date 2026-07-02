import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import PlayerControls from './PlayerControls';
import { toast } from 'sonner';

const VideoPlayer = ({ lesson, onLessonComplete }) => {
  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const [watchSeconds, setWatchSeconds] = useState(0);

  const COMPLETE_AFTER_SECONDS = 30; // demo threshold — real app would use % of video length

  useEffect(() => {
    setWatchSeconds(0);
    clearInterval(timerRef.current);

    if (!lesson?.youtubeId || lesson.completed) return;

    timerRef.current = setInterval(() => {
      setWatchSeconds((prev) => {
        const next = prev + 1;
        if (next === COMPLETE_AFTER_SECONDS) {
          onLessonComplete?.(lesson.id);
          toast.success('Lesson completed!', {
            description: `"${lesson.title}" marked as complete`,
          });
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [lesson?.id]);

  const handleBookmark = () => {
    toast.success('Bookmark added', {
      description: `Saved a bookmark on "${lesson?.title}"`,
    });
  };

  const handleFullscreen = () => {
    containerRef.current?.requestFullscreen?.();
  };

  if (!lesson?.youtubeId) {
    return (
      <div className="aspect-video bg-[#0B1120] flex items-center justify-center rounded-t-xl">
        <p className="text-sm text-slate-500">
          Select a video lesson to begin watching
        </p>
      </div>
    );
  }

  return (
    <motion.div
      key={lesson.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      ref={containerRef}
      className="bg-black rounded-t-xl overflow-hidden"
    >
      <div className="aspect-video w-full">
        <iframe
          key={lesson.youtubeId}
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1&autoplay=1`}
          title={lesson.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <PlayerControls onBookmark={handleBookmark} onFullscreen={handleFullscreen} />
    </motion.div>
  );
};

export default VideoPlayer;