export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

export const FIREBASE_CONFIG = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const ROUTES = {
  LOGIN: '/auth/login',
  COURSES: '/courses',
  COURSE_DETAIL: '/courses/:id',
  LESSON_DETAIL: '/courses/:courseId/lessons/:lessonId',
  NOT_FOUND: '*',
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  PROGRESS_DATA: 'progress_data',
};

export const PAGINATION = {
  PAGE_SIZE: 9,
  DEFAULT_PAGE: 1,
};

export const COURSE_LEVELS = [
  { value: 'S', label: 'Starter', color: '#f5222d' },
  { value: 'Pres', label: 'Pre-School', color: '#fa8c16' },
  { value: 'TC', label: 'Tiểu Chưởng', color: '#52c41a' },
  { value: 'MTC', label: 'Minh Tiểu Chưởng', color: '#1890ff' },
];

export const COURSE_TYPES = [
  { value: 'IELTS', label: 'IELTS', color: '#722ed1' },
  { value: 'TOEIC', label: 'TOEIC', color: '#eb2f96' },
  { value: '4SKILLS', label: '4 Skills', color: '#13c2c2' },
  { value: 'VSTEP', label: 'VSTEP', color: '#fa8c16' },
];

