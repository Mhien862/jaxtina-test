export type LessonStatus = 'not-started' | 'in-progress' | 'completed';
export type CourseStatus = 'not-started' | 'in-progress' | 'completed';
export type CourseLevel = 'S' | 'Pres' | 'TC' | 'MTC';
export type KindOfCourse = 'IELTS' | 'TOEIC' | '4SKILLS' | 'VSTEP';

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: number; // minutes
  url: string;
  description: string;
  status: LessonStatus;
  order: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: CourseLevel;
  kindOfCourse: KindOfCourse;
  totalLessons: number;
  progress: number;
  status?: CourseStatus;
  lessons: Lesson[];
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ProgressData {
  [courseId: string]: {
    [lessonId: string]: LessonStatus;
  };
}

