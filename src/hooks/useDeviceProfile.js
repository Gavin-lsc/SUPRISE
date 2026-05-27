import { useMemo } from 'react';

export function useDeviceProfile() {
  return useMemo(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const small = window.innerWidth < 768;
    const isMobile = touch || small;
    return {
      isMobile,
      dpr: isMobile ? [1, 1.4] : [1, 2],
      particleCount: isMobile ? 1300 : 2200,
      bloomIntensity: isMobile ? 0.55 : 0.8
    };
  }, []);
}
