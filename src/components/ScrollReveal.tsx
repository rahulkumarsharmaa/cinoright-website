import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number; // delay in milliseconds
  direction?: 'down-from-top' | 'up-from-bottom' | 'zoom' | 'fade';
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'down-from-top',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const getTransitionStyle = () => {
    if (isVisible) {
      return 'opacity-100 translate-y-0 scale-100';
    }

    switch (direction) {
      case 'down-from-top':
        return 'opacity-0 -translate-y-6 scale-100';
      case 'up-from-bottom':
        return 'opacity-0 translate-y-6 scale-100';
      case 'zoom':
        return 'opacity-0 scale-95 translate-y-2';
      case 'fade':
        return 'opacity-0 translate-y-0 scale-100';
      default:
        return 'opacity-0 -translate-y-6 scale-100';
    }
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${getTransitionStyle()} ${className}`}
    >
      {children}
    </div>
  );
}
