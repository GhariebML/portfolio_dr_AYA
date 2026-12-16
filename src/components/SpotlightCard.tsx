import type { MouseEvent, ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  as?: 'div' | 'article' | 'button';
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  as = 'div',
}: SpotlightCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  if (as === 'button') {
    return (
      <button
        type="button"
        onMouseMove={handleMouseMove}
        onClick={onClick}
        className={`spotlight-card ${className}`}
      >
        {children}
      </button>
    );
  }

  if (as === 'article') {
    return (
      <article
        onMouseMove={handleMouseMove}
        onClick={onClick}
        className={`spotlight-card ${className}`}
      >
        {children}
      </article>
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}
