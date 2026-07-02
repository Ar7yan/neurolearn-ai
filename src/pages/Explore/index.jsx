import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import coursesData from '@/data/courses.json';
import SearchBar from '@/components/courses/SearchBar';
import FilterPanel from '@/components/courses/FilterPanel';
import SortDropdown from '@/components/courses/SortDropdown';
import CourseGrid from '@/components/courses/CourseGrid';

const parseDurationHours = (duration) => {
  const match = duration.match(/(\d+)h/);
  return match ? parseInt(match[1], 10) : 0;
};

const matchesDuration = (course, bucket) => {
  const hours = parseDurationHours(course.duration);
  if (bucket === 'short') return hours < 15;
  if (bucket === 'medium') return hours >= 15 && hours <= 30;
  if (bucket === 'long') return hours > 30;
  return true;
};

const Explore = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: null,
    difficulty: null,
    duration: null,
  });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Ensures data/state is settled before first paint of the grid,
    // avoiding the "looks empty/unstyled until manual refresh" issue
    setIsReady(true);
  }, []);

  const filteredCourses = useMemo(() => {
    let result = [...coursesData];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q) ||
          c.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          c.category.toLowerCase().includes(q)
      );
    }

    // Filters
    if (filters.category) {
      result = result.filter((c) => c.category === filters.category);
    }
    if (filters.difficulty) {
      result = result.filter((c) => c.difficulty === filters.difficulty);
    }
    if (filters.duration) {
      result = result.filter((c) => matchesDuration(c, filters.duration));
    }

    // Sort
    switch (sort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => b.id.localeCompare(a.id));
        break;
      case 'popular':
      default:
        result.sort((a, b) => b.students - a.students);
        break;
    }

    return result;
  }, [search, filters, sort]);

  if (!isReady) {
    return (
      <div className="pt-32 pb-20 px-6 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="h-10 w-64 rounded-lg bg-white/5 animate-pulse mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="glass-card h-72 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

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
            Explore <span className="gradient-text">Courses</span>
          </h1>
          <p className="text-slate-400">
            {filteredCourses.length} course{filteredCourses.length !== 1 && 's'} available
          </p>
        </motion.div>

        {/* Search + Sort row */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
          <div className="flex-1 w-full">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <SortDropdown value={sort} onChange={setSort} />
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card text-sm text-slate-200"
            >
              {mobileFiltersOpen ? (
                <X className="w-3.5 h-3.5" />
              ) : (
                <SlidersHorizontal className="w-3.5 h-3.5" />
              )}
              Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* Filter panel — desktop always visible, mobile toggled */}
          <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="lg:sticky lg:top-28">
              <FilterPanel filters={filters} onChange={setFilters} />
            </div>
          </div>

          {/* Course grid */}
          <CourseGrid
            courses={filteredCourses}
            onCourseClick={(course) => navigate(`/course/${course.id}`)}
          />
        </div>
      </div>
    </div>
  );
};

export default Explore;