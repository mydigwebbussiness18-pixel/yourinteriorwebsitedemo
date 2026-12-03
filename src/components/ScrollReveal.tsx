import React, { useEffect, useRef, useState } from 'react';

export type ScrollRevealVariant =
  | 'fade-up'
  | 'fade-left'
  | 'fade-right'
  | 'zoom-in';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number; // milliseconds
  duration?: number; // seconds (0.5 - 0.9 recommended)
  className?: string;
}

type RevealCallback = () => void;

const callbackMap = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbackMap.get(entry.target);
            if (cb) {
              cb();
              callbackMap.delete(entry.target);
            }
            obs.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      }
    );
  }
  return sharedObserver;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.65,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = getSharedObserver();
    callbackMap.set(node, () => setIsVisible(true));
    observer.observe(node);

    return () => {
      callbackMap.delete(node);
      observer.unobserve(node);
    };
  }, [isVisible]);

  const clampedDuration = Math.max(0.5, Math.min(0.9, duration));

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-visible={isVisible ? 'true' : 'false'}
      style={{
        transitionDuration: `${clampedDuration}s`,
        transitionDelay: `${Math.max(0, delay)}ms`,
      }}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
};
