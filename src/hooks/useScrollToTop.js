import { useState, useEffect } from 'react';

export const useScrollToTop = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Add Smooth Scrolling To Html Element
    document.documentElement.style.scrollBehavior = 'smooth';

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.addEventListener('scroll', handleScroll);
      // Clean Up smooth scroll on unmount
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return showScrollTop;
}

export default useScrollToTop;
