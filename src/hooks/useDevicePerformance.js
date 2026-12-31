import { useEffect, useState } from 'react';

/**
 * Detects viewport size, reduced-motion preference, and device capability
 * so Three.js scenes and 3D CSS tilt effects scale down cleanly on mobile.
 */
export function useDevicePerformance() {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, reducedMotion: false, dpr: [1, 1.5] };
    }
    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return {
      isMobile,
      reducedMotion,
      dpr: isMobile ? [1, 1.25] : [1, 1.75],
    };
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isMobile = mobileQuery.matches;
      const reducedMotion = motionQuery.matches;
      setState({
        isMobile,
        reducedMotion,
        dpr: isMobile ? [1, 1.25] : [1, 1.75],
      });
    };

    update();
    mobileQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      mobileQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return state;
}
