import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'up' | 'left' | 'right' | 'scale';
  threshold?: number;
}

export function RevealSection({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
  threshold = 0.08,
}: RevealSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const style = {
    '--reveal-delay': `${delayMs}ms`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-reveal={variant}
      style={style}
      className={`reveal-item ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
