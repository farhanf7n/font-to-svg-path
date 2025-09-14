import { useCallback } from 'react';

export const useDebounce = (callback: (...args: any[]) => void, delay: number = 200) => {
  let timeoutId: NodeJS.Timeout | null = null;

  const debouncedFunction = useCallback((...args: any[]) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    timeoutId = setTimeout(() => {
      callback(...args);
    }, delay);
  }, [callback, delay]);

  const cancel = useCallback(() => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  }, []);

  return { debouncedFunction, cancel };
};
