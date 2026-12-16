import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';

export const LUXURY_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 32,
  mass: 0.85,
};

export const SOFT_SPRING = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export function PageTransition({
  routeKey,
  children,
}: {
  routeKey: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

const containerVariants: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.02,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: SOFT_SPRING,
  },
};

export function StaggerContainer({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  strength = 0.22,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
  ariaLabel?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={reduced ? undefined : { scale: 0.965 }}
      transition={LUXURY_SPRING}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function FloatingChip({
  children,
  className = '',
  phase = 0,
}: {
  children: ReactNode;
  className?: string;
  phase?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      animate={{ y: phase === 0 ? [0, -5, 0] : [0, 5, 0] }}
      transition={{
        duration: 4.6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: phase * 0.6,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AmbientAuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="aurora-orb-a absolute -top-28 end-[8%] h-[380px] w-[380px] rounded-full bg-[#0D9488]/[0.07] dark:bg-[#2DD4BF]/[0.08] blur-3xl" />
      <div className="aurora-orb-b absolute top-[28%] -start-24 h-[340px] w-[340px] rounded-full bg-[#B8863B]/[0.06] dark:bg-[#E5C17B]/[0.06] blur-3xl" />
      <div className="aurora-orb-a absolute -bottom-32 end-[22%] h-[360px] w-[360px] rounded-full bg-[#0A192F]/[0.04] dark:bg-[#0EA5E9]/[0.06] blur-3xl" />
    </div>
  );
}
