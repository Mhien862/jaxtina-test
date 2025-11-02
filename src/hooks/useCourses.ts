import { useState, useEffect, useCallback } from 'react';
import { Course } from '@/types';
import { courseService } from '@/services/courseService';

interface UseCoursesOptions {
  page?: number;
  limit?: number;
  search?: string;
  level?: string;
}

interface UseCoursesResult {
  courses: Course[];
  loading: boolean;
  error: string | null;
  total: number;
  refetch: () => Promise<void>;
}

export const useCourses = (options: UseCoursesOptions = {}): UseCoursesResult => {
  const { page = 1, limit = 9, search = '', level = 'All' } = options;
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await courseService.getCourses(page, limit, search, level);
      setCourses(response.courses);
      setTotal(response.total);
    } catch (err) {
      setError('Failed to load courses. Please try again.');
      setCourses([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, level]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return {
    courses,
    loading,
    error,
    total,
    refetch: fetchCourses,
  };
};

