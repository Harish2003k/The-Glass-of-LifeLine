import { useState, useEffect } from 'react';

export function useScrollyEngine() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentDepth, setCurrentDepth] = useState(0);
  const [activeAct, setActiveAct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      
      setScrollProgress(progress);
      // Map 0 to 8000 meters depth
      setCurrentDepth(Math.round(progress * 8000));

      // Act thresholds: Hero = 0, Act 1 = 1, Act 2 = 2, Act 3 = 3, Act 4 = 4, Act 5 = 5
      if (progress < 0.12) {
        setActiveAct(0);
      } else if (progress < 0.32) {
        setActiveAct(1);
      } else if (progress < 0.52) {
        setActiveAct(2);
      } else if (progress < 0.72) {
        setActiveAct(3);
      } else if (progress < 0.90) {
        setActiveAct(4);
      } else {
        setActiveAct(5);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollState = {
    activeAct,
    currentAct: activeAct,
    currentDepth,
    scrollProgress
  };

  return {
    ...scrollState,
    scrollState
  };
}
