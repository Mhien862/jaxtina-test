import { useProgressContext } from '@/contexts/ProgressContext';

export const useProgress = () => {
  return useProgressContext();
};

