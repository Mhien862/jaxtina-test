import { useState, useEffect, useCallback } from 'react';
import { storage } from '@/lib/storage';

export const useLocalStorage = <T>(
  key: string,
  initialValue: T
): [T, (value: T) => void, () => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    const item = storage.get<T>(key);
    return item !== null ? item : initialValue;
  });

  const setValue = useCallback(
    (value: T) => {
      setStoredValue(value);
      storage.set(key, value);
    },
    [key]
  );

  const removeValue = useCallback(() => {
    setStoredValue(initialValue);
    storage.remove(key);
  }, [key, initialValue]);

  useEffect(() => {
    const item = storage.get<T>(key);
    if (item !== null) {
      setStoredValue(item);
    }
  }, [key]);

  return [storedValue, setValue, removeValue];
};

