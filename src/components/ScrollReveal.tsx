import { useEffect, useRef, useState, type ReactNode } from 'react';
import { getStaggerDelayMs } from '../utils/animations';

interface ScrollRevealProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Hardware-accelerated scroll-reveal wrapper powered by IntersectionObserver.
 * Animates only opacity & transform with a 75ms per-card stagger and respects
 * prefers-reduced-motion automatically.
 */
export function ScrollReveal({
  children,
  index = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    return prefersReducedMotion() || typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (visible) {
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(node);
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const delayMs = getStaggerDelayMs(index);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`ohs-reveal ${visible ? 'ohs-reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
