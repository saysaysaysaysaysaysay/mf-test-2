import { useEffect } from 'react';

export const useTitle = (title?: string) => {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }

    return () => {
      document.title = prevTitle;
    };
  }, [title]);
};
