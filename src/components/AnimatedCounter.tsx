import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
  className?: string;
}

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

function parseNumericToken(raw: string): {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
  useArabicDigits: boolean;
} | null {
  const useArabicDigits = /[٠-٩]/.test(raw);
  const normalized = raw.replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
  const match = normalized.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const target = Number.parseFloat(match[2]);
  if (!Number.isFinite(target)) return null;

  const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;
  return {
    prefix: match[1],
    target,
    decimals,
    suffix: match[3],
    useArabicDigits,
  };
}

function formatNumber(n: number, decimals: number, useArabicDigits: boolean): string {
  const fixed = decimals > 0 ? n.toFixed(decimals) : String(Math.round(n));
  if (!useArabicDigits) return fixed;
  return fixed.replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)] ?? d);
}

export function AnimatedCounter({
  value,
  durationMs = 950,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = parseNumericToken(value);
  const [display, setDisplay] = useState<string>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplay(value);
    hasAnimatedRef.current = false;
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed) return;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(value);
      return;
    }

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const start = performance.now();
      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = parsed.target * eased;
        setDisplay(
          `${parsed.prefix}${formatNumber(current, parsed.decimals, parsed.useArabicDigits)}${parsed.suffix}`
        );
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, durationMs, parsed?.target, parsed?.prefix, parsed?.suffix, parsed?.decimals, parsed?.useArabicDigits]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
