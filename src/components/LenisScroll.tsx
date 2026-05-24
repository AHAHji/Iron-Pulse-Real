import { useEffect } from 'react';
import Lenis from 'lenis';

interface LenisScrollProps {
  currentPage?: string;
}

export default function LenisScroll({ currentPage }: LenisScrollProps) {
  useEffect(() => {
    // Detect mobile/touch support to conditionally configure smooth scroll parameters
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ultra premium exponential out transition
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !isTouchDevice, // disable on mobile to preserve direct native kinetic touch behavior
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5,
    });

    (window as any).lenis = lenis;

    let frameId: number;

    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);

    // Let the entering page transition finish first, then calculate correct final height
    lenis.resize();
    const resizeTimeout = setTimeout(() => {
      lenis.resize();
    }, 450);

    // Bind scroll to standard document/window event so developers can still listen to window.scrollY safely
    const handleScroll = () => {
      // Trigger scroll-triggered animations if needed
    };
    lenis.on('scroll', handleScroll);

    return () => {
      clearTimeout(resizeTimeout);
      lenis.off('scroll', handleScroll);
      cancelAnimationFrame(frameId);
      lenis.destroy();
      if ((window as any).lenis === lenis) {
        (window as any).lenis = undefined;
      }
    };
  }, [currentPage]);

  return null;
}
