import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap, Home, Lightbulb, Mail } from 'lucide-react';
import type { RoutePath } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';
import { LUXURY_SPRING } from './MotionPrimitives';

interface MobileBottomDockProps {
  lang: Language;
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const DOCK_ITEMS: Array<{
  path: RoutePath;
  Icon: typeof Home;
}> = [
  { path: '/', Icon: Home },
  { path: '/research', Icon: BookOpen },
  { path: '/innovation', Icon: Lightbulb },
  { path: '/teaching', Icon: GraduationCap },
  { path: '/recognition', Icon: Award },
  { path: '/collaborate', Icon: Mail },
];

export function MobileBottomDock({ lang, currentPath, onNavigate }: MobileBottomDockProps) {
  const nav = TRANSLATIONS[lang].nav;

  const getLabel = (path: RoutePath): string => {
    if (path === '/') return nav.overview;
    return nav.links[path];
  };

  return (
    <nav
      aria-label={nav.mobileNavLabel}
      className="no-print md:hidden fixed bottom-2.5 inset-x-3 z-30 rounded-2xl border border-[#DCE3EF]/90 dark:border-[#1B2A42]/95 glass-surface px-1.5 py-1.5 shadow-[0_16px_40px_-12px_rgba(6,16,33,0.38)]"
    >
      <div className="grid grid-cols-6 gap-0.5">
        {DOCK_ITEMS.map(({ path, Icon }) => {
          const active = currentPath === path;
          return (
            <button
              key={path}
              type="button"
              onClick={() => onNavigate(path)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 px-1 text-center transition-colors cursor-pointer ${
                active
                  ? 'text-[#FFFFFF] dark:text-[#060A14]'
                  : 'text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-dock-active-pill"
                  transition={LUXURY_SPRING}
                  className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-tr from-[#0A192F] to-[#0D9488] dark:from-[#2DD4BF] dark:to-[#5EEAD4] shadow-sm"
                />
              )}
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="max-w-full truncate text-[9.5px] font-semibold leading-tight">
                {getLabel(path)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
