import { Course, Lesson, CourseLevel, KindOfCourse } from '@/types';

// Mock data generator
const generateMockCourses = (): Course[] => {
  const levels: CourseLevel[] = ['S', 'Pres', 'TC', 'MTC'];
  const types: KindOfCourse[] = ['IELTS', 'TOEIC', '4SKILLS', 'VSTEP'];
  
  const courses: Course[] = [];

  for (let i = 1; i <= 50; i++) {
    const lessonCount = Math.floor(Math.random() * 15) + 5;
    const lessons: Lesson[] = [];

    for (let j = 1; j <= lessonCount; j++) {
      lessons.push({
        id: `lesson-${i}-${j}`,
        courseId: `course-${i}`,
        title: `Lesson ${j}: ${getLessonTitle(j)}`,
        duration: Math.floor(Math.random() * 45) + 15,
        url: `https://example.com/videos/course-${i}-lesson-${j}.mp4`,
        description: `This is a detailed description for lesson ${j}. In this lesson, you will learn important concepts and practice key skills needed to master this topic. We'll cover essential vocabulary, grammar points, and practical exercises.`,
        status: 'not-started',
        order: j,
      });
    }

    courses.push({
      id: `course-${i}`,
      title: `${types[i % types.length]} Course ${i}: ${getCourseTitle(i)}`,
      description: `This comprehensive ${types[i % types.length]} course is designed to help you achieve your language learning goals. With ${lessonCount} carefully structured lessons, you'll develop all the skills you need to succeed. Our expert instructors guide you through engaging content, practical exercises, and real-world applications. Whether you're preparing for exams or improving general proficiency, this course provides everything you need.`,
      thumbnail: `https://picsum.photos/seed/course-${i}/800/450`,
      level: levels[i % levels.length],
      kindOfCourse: types[i % types.length],
      totalLessons: lessonCount,
      progress: 0,
      status: 'not-started',
      lessons,
    });
  }

  return courses;
};

const getLessonTitle = (index: number): string => {
  const titles = [
    'Introduction and Overview',
    'Basic Fundamentals',
    'Core Concepts',
    'Advanced Techniques',
    'Practical Application',
    'Review and Practice',
    'Real-world Examples',
    'Common Mistakes',
    'Expert Tips',
    'Deep Dive',
    'Strategies and Methods',
    'Practice Exercises',
    'Assessment and Feedback',
    'Advanced Topics',
    'Final Review',
  ];
  return titles[index % titles.length];
};

const getCourseTitle = (index: number): string => {
  const titles = [
    'Complete Mastery',
    'From Zero to Hero',
    'Advanced Techniques',
    'Practical Skills',
    'Professional Level',
    'Expert Training',
    'Fast Track',
    'Comprehensive Guide',
    'Essential Skills',
    'Master Class',
  ];
  return titles[index % titles.length];
};

// Mock courses data
const mockCourses = generateMockCourses();

export const courseService = {
  getCourses: async (
    page: number = 1,
    limit: number = 9,
    search?: string,
    level?: string
  ): Promise<{ courses: Course[]; total: number }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filteredCourses = [...mockCourses];

    // Apply search filter
    if (search) {
      filteredCourses = filteredCourses.filter((course) =>
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Apply level filter
    if (level && level !== 'All') {
      filteredCourses = filteredCourses.filter((course) => course.level === level);
    }

    const total = filteredCourses.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedCourses = filteredCourses.slice(start, end);

    return {
      courses: paginatedCourses,
      total,
    };
  },

  getCourseById: async (id: string): Promise<Course | null> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const course = mockCourses.find((c) => c.id === id);
    return course || null;
  },

  getLessonById: async (courseId: string, lessonId: string): Promise<Lesson | null> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const course = mockCourses.find((c) => c.id === courseId);
    if (!course) return null;

    const lesson = course.lessons.find((l) => l.id === lessonId);
    return lesson || null;
  },
};

