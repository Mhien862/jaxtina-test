import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { LessonStatus, ProgressData, CourseStatus } from '@/types';
import { STORAGE_KEYS } from '@/lib/constants';
import { storage } from '@/lib/storage';

interface ProgressContextType {
  progressData: ProgressData;
  getLessonStatus: (courseId: string, lessonId: string) => LessonStatus;
  updateLessonStatus: (courseId: string, lessonId: string, status: LessonStatus) => void;
  getCourseProgress: (courseId: string, totalLessons: number) => number;
  getCourseStatus: (courseId: string, totalLessons: number) => CourseStatus;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progressData, setProgressData] = useState<ProgressData>({});

  useEffect(() => {
    // Load progress data from localStorage
    const savedProgress = storage.get<ProgressData>(STORAGE_KEYS.PROGRESS_DATA);
    if (savedProgress) {
      setProgressData(savedProgress);
    }
  }, []);

  const saveProgress = useCallback((newProgress: ProgressData) => {
    setProgressData(newProgress);
    storage.set(STORAGE_KEYS.PROGRESS_DATA, newProgress);
  }, []);

  const getLessonStatus = useCallback(
    (courseId: string, lessonId: string): LessonStatus => {
      return progressData[courseId]?.[lessonId] || 'not-started';
    },
    [progressData]
  );

  const updateLessonStatus = useCallback(
    (courseId: string, lessonId: string, status: LessonStatus) => {
      const newProgress = {
        ...progressData,
        [courseId]: {
          ...progressData[courseId],
          [lessonId]: status,
        },
      };
      saveProgress(newProgress);
    },
    [progressData, saveProgress]
  );

  const getCourseProgress = useCallback(
    (courseId: string, totalLessons: number): number => {
      const courseLessons = progressData[courseId];
      if (!courseLessons || totalLessons === 0) return 0;

      const completedLessons = Object.values(courseLessons).filter(
        (status) => status === 'completed'
      ).length;

      return Math.round((completedLessons / totalLessons) * 100);
    },
    [progressData]
  );

  const getCourseStatus = useCallback(
    (courseId: string, totalLessons: number): CourseStatus => {
      const progress = getCourseProgress(courseId, totalLessons);
      
      if (progress === 0) return 'not-started';
      if (progress === 100) return 'completed';
      return 'in-progress';
    },
    [getCourseProgress]
  );

  const value: ProgressContextType = {
    progressData,
    getLessonStatus,
    updateLessonStatus,
    getCourseProgress,
    getCourseStatus,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgressContext = (): ProgressContextType => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgressContext must be used within ProgressProvider');
  }
  return context;
};

