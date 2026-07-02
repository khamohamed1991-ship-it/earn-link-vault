import { useState, useEffect } from 'react';

const PASSWORD = 'YOUTUBER2024';
const MAX_ATTEMPTS = 5;

const useLocalStorageState = <T,>(key: string, defaultValue: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
    const [state, setState] = useState<T>(() => {
        if (typeof window === 'undefined') return defaultValue;
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.log(error);
            return defaultValue;
        }
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.localStorage.setItem(key, JSON.stringify(state));
        }
    }, [key, state]);

    return [state, setState];
}

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('isAuthenticated') === 'true';
  });
  
  const [attempts, setAttempts] = useLocalStorageState<number>('loginAttempts', 0);
  const [isBlocked, setIsBlocked] = useLocalStorageState<boolean>('isBlocked', false);

  useEffect(() => {
    if (attempts >= MAX_ATTEMPTS) {
      setIsBlocked(true);
    }
  }, [attempts, setIsBlocked]);
  
  const login = (password: string): boolean => {
    if (isBlocked) return false;

    if (password === PASSWORD) {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('isAuthenticated', 'true');
      }
      setIsAuthenticated(true);
      setAttempts(0);
      return true;
    } else {
      setAttempts(prev => prev + 1);
      return false;
    }
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
        sessionStorage.removeItem('isAuthenticated');
    }
    setIsAuthenticated(false);
  };

  return { isAuthenticated, login, logout, attempts, isBlocked };
};
