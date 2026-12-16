import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  scrollProgress: number;
  label: string;
}

export function BackToTop({ scrollProgress, label }: BackToTopProps) {
  const visible = scrollProgress > 0.14;
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(1, Math.max(0, scrollProgress)));

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`no-print fixed bottom-22 start-3.5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC]/92 dark:bg-[#0D1526]/92 text-[#0A192F] dark:text-[#2DD4BF] shadow-[0_10px_28px_-10px_rgba(14,35,64,0.35)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#0D9488] dark:hover:border-[#2DD4BF] cursor-pointer lg:bottom-6 lg:start-6 ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 44 44"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
