import { useParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import coursesData from '@/data/courses.json';
import courseContent from '@/data/courseContent.json';
import CourseHero from './CourseHero';
import CurriculumPreview from './CurriculumPreview';
import InstructorCard from './InstructorCard';
import CourseIncludes from './CourseIncludes';
import FAQSection from './FAQSection';
import RelatedCourses from './RelatedCourses';

const LEARNING_POINTS = [
  'Build production-grade projects from scratch',
  'Master core concepts through hands-on practice',
  'Get AI-assisted feedback as you learn',
  'Earn a certificate upon completion',
];

const Course = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const course = coursesData.find((c) => c.id === courseId);
  const content = courseContent[courseId];
  const firstVideoId = content?.modules?.[0]?.lessons?.find(
    (l) => l.youtubeId
  )?.youtubeId;

  if (!course) {
    return (
      <div className="pt-40 text-center">
        <p className="text-slate-400 mb-4">Course not found.</p>
        <Link to="/explore" className="text-violet-400 hover:text-violet-300 text-sm">
          ← Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <CourseHero
        course={{ ...course, onEnroll: () => navigate(`/player/${course.id}`) }}
        previewYoutubeId={firstVideoId}
      />

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold text-white mb-4">
              What you'll learn
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {LEARNING_POINTS.map((point) => (
                <div key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-300">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <CurriculumPreview modules={content?.modules} />
          <FAQSection />
        </div>

        <div className="space-y-6">
          <CourseIncludes />
          <InstructorCard name={course.instructor} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <RelatedCourses currentCourseId={course.id} category={course.category} />
      </div>
    </div>
  );
};

export default Course;