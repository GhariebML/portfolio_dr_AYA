import { Fragment, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LUXURY_SPRING } from './MotionPrimitives';
import {
  AlertCircle,
  ArrowUpRight,
  BookOpenText,
  Check,
  Copy,
  MessageSquareText,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import type { RoutePath } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';
import type { RouteSuggestion } from '../utils/chatContext';
import { answerFromVerifiedDossier } from '../utils/localPortfolioAgent';

interface PortfolioChatbotProps {
  lang: Language;
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedRoutes?: RouteSuggestion[];
}

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedAssistantReply({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: Array<
    | { type: 'h'; text: string }
    | { type: 'p'; lines: string[] }
    | { type: 'ul'; items: string[] }
    | { type: 'ol'; items: string[] }
  > = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    // Skip raw markdown horizontal rules
    if (/^[-*_]{3,}$/.test(trimmed)) continue;

    const headingMatch = trimmed.match(/^#{1,4}\s+(.*)$/);
    if (headingMatch) {
      blocks.push({ type: 'h', text: headingMatch[1].replace(/\*\*/g, '') });
      continue;
    }

    const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ul') {
        last.items.push(bulletMatch[1]);
      } else {
        blocks.push({ type: 'ul', items: [bulletMatch[1]] });
      }
      continue;
    }

    const orderedMatch = trimmed.match(/^\d+[.)]\s+(.*)$/);
    if (orderedMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ol') {
        last.items.push(orderedMatch[1]);
      } else {
        blocks.push({ type: 'ol', items: [orderedMatch[1]] });
      }
      continue;
    }

    const last = blocks[blocks.length - 1];
    if (last && last.type === 'p') {
      last.lines.push(trimmed);
    } else {
      blocks.push({ type: 'p', lines: [trimmed] });
    }
  }

  return (
    <div className="space-y-2.5 text-[13.5px] leading-[1.72] text-[#1E293B] dark:text-slate-200">
      {blocks.map((block, bIdx) => {
        if (block.type === 'h') {
          return (
            <h3
              key={bIdx}
              className="font-editorial pt-1 text-[15px] font-bold text-[#0A192F] dark:text-[#2DD4BF]"
            >
              {block.text}
            </h3>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul
              key={bIdx}
              className="space-y-1.5 ps-4 list-disc marker:text-[#0D9488] dark:marker:text-[#2DD4BF]"
            >
              {block.items.map((item, iIdx) => (
                <li key={iIdx}>{renderInlineBold(item)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol
              key={bIdx}
              className="space-y-1.5 ps-5 list-decimal marker:font-semibold marker:text-[#0D9488] dark:marker:text-[#2DD4BF]"
            >
              {block.items.map((item, iIdx) => (
                <li key={iIdx}>{renderInlineBold(item)}</li>
              ))}
            </ol>
          );
        }
        return (
          <p key={bIdx}>
            {block.lines.map((line, lIdx) => (
              <Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {renderInlineBold(line)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

function StreamingAssistantReply({ text, animateStream }: { text: string; animateStream: boolean }) {
  const [visibleChars, setVisibleChars] = useState(animateStream ? 18 : text.length);

  useEffect(() => {
    if (!animateStream) {
      setVisibleChars(text.length);
      return;
    }
    setVisibleChars(18);
    const step = Math.max(12, Math.ceil(text.length / 28));
    const timer = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev + step >= text.length) {
          window.clearInterval(timer);
          return text.length;
        }
        return prev + step;
      });
    }, 22);
    return () => window.clearInterval(timer);
  }, [animateStream, text]);

  return <FormattedAssistantReply text={text.slice(0, visibleChars)} />;
}

export function PortfolioChatbot({ lang, currentPath, onNavigate }: PortfolioChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[lang].chatbot;

  // Enforce 100% strict language isolation: reset conversation when language changes
  useEffect(() => {
    setMessages([]);
    setDraft('');
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setCopiedId(null);
  }, [lang]);

  // Focus input when opening drawer and close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, errorMsg]);

  const sendMessage = async (rawPrompt: string) => {
    const trimmed = rawPrompt.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setDraft('');
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          currentRoute: currentPath,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        suggestedRoutes?: RouteSuggestion[];
        error?: string;
      };

      if (!response.ok || !data.reply) {
        const localFallback = answerFromVerifiedDossier(trimmed, lang, currentPath);
        const assistantMsg: ChatMessage = {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: 'assistant',
          text: localFallback.reply,
          suggestedRoutes: localFallback.suggestedRoutes,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'assistant',
        text: data.reply,
        suggestedRoutes: Array.isArray(data.suggestedRoutes) ? data.suggestedRoutes : [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const localFallback = answerFromVerifiedDossier(trimmed, lang, currentPath);
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'assistant',
        text: localFallback.reply,
        suggestedRoutes: localFallback.suggestedRoutes,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (!lastFailedPrompt || isLoading) return;
    // Remove the failed trailing user message so we don't duplicate it before re-sending
    setMessages((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].role === 'user' && prev[prev.length - 1].text === lastFailedPrompt) {
        return prev.slice(0, -1);
      }
      return prev;
    });
    const retryPrompt = lastFailedPrompt;
    setLastFailedPrompt(null);
    setErrorMsg(null);
    // Defer slightly so state settles cleanly
    window.setTimeout(() => {
      void sendMessage(retryPrompt);
    }, 10);
  };

  const handleReset = () => {
    setMessages([]);
    setDraft('');
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setCopiedId(null);
    inputRef.current?.focus();
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleRouteClick = (path: RoutePath) => {
    onNavigate(path);
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <div className="no-print fixed bottom-22 end-3.5 z-40 lg:bottom-6 lg:end-6">
      <AnimatePresence mode="wait" initial={false}>
        {!isOpen ? (
          <motion.button
            key="chat-launcher"
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={LUXURY_SPRING}
            onClick={() => setIsOpen(true)}
            aria-label={t.launcherTooltip}
            title={t.launcherTooltip}
            className="cta-shimmer group relative inline-flex h-12 items-center gap-2.5 rounded-full border border-[#2DD4BF]/55 bg-[#0A192F] px-4 text-xs font-semibold text-[#F7F8FC] shadow-[0_14px_34px_-10px_rgba(14,35,64,0.72)] hover:bg-[#112B52] hover:border-[#2DD4BF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] cursor-pointer sm:px-5"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#2DD4BF] pulse-gold-dot"
            />
            <MessageSquareText className="h-4 w-4 text-[#2DD4BF] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            <span className="hidden sm:inline">{t.launcherLabel}</span>
          </motion.button>
        ) : (
          <motion.section
            key="chat-panel"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={LUXURY_SPRING}
            role="dialog"
            aria-modal="false"
            aria-labelledby="portfolio-chatbot-title"
            className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] shadow-[0_24px_60px_-20px_rgba(14,35,64,0.5)] w-[calc(100vw-1.75rem)] max-w-[410px] h-[min(68dvh,540px)] lg:h-[min(78dvh,600px)]"
          >
          {/* Oxford Navy Editorial Header */}
          <header className="flex items-center justify-between gap-3 border-b border-[#1E3A5F] bg-[#0A192F] px-4 py-3.5 text-[#F7F8FC]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#2DD4BF]/40 bg-[#112B52] text-[#2DD4BF]">
                <BookOpenText className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2
                  id="portfolio-chatbot-title"
                  className="font-editorial truncate text-base font-semibold text-[#F7F8FC] leading-tight"
                >
                  {t.title}
                </h2>
                <p className="truncate text-[11px] text-[#2DD4BF]">
                  {t.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label={t.resetLabel}
                  title={t.resetLabel}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-300 hover:bg-[#112B52] hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.closeLabel}
                title={t.closeLabel}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-300 hover:bg-[#112B52] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Scrollable Conversation Area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
          >
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-4">
                  <p className="font-editorial text-lg font-semibold text-[#0A192F] dark:text-[#F1F5F9]">
                    {t.welcomeTitle}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                    {t.welcomeBody}
                  </p>
                </div>

                <div>
                  <p className="font-mono-data text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
                    {t.suggestedHeading}
                  </p>
                  <div className="space-y-2">
                    {t.suggestedPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="w-full rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-3.5 py-2.5 text-start text-xs leading-relaxed text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] hover:bg-[#EEF2F8]/60 dark:hover:bg-[#162233] transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
                >
                  {msg.role === 'user' ? (
                    <div className="max-w-[85%] rounded-xl rounded-ee-sm bg-[#0A192F] dark:bg-[#1C3557] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#F7F8FC]">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="w-full rounded-xl rounded-es-sm border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-3.5 shadow-2xs">
                      <StreamingAssistantReply
                        text={msg.text}
                        animateStream={msg.id === messages[messages.length - 1]?.id}
                      />

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EEF7] dark:border-[#1B2A42] pt-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {msg.suggestedRoutes && msg.suggestedRoutes.length > 0 && (
                            <>
                              <span className="text-[10.5px] font-medium text-[#64748B] dark:text-slate-400">
                                {t.relatedSectionsLabel}:
                              </span>
                              {msg.suggestedRoutes.map((route) => (
                                <button
                                  key={route.path}
                                  type="button"
                                  onClick={() => handleRouteClick(route.path)}
                                  className="inline-flex items-center gap-1 rounded border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-2 py-0.5 text-[11px] font-medium text-[#0A192F] dark:text-[#2DD4BF] hover:border-[#0D9488] transition-colors cursor-pointer"
                                >
                                  <span>{route.label}</span>
                                  <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                                </button>
                              ))}
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.id, msg.text)}
                          aria-label={copiedId === msg.id ? t.copiedLabel : t.copyLabel}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] dark:text-slate-400 hover:text-[#0A192F] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3 w-3 text-[#0F766E] dark:text-emerald-400" aria-hidden="true" />
                              <span>{t.copiedLabel}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>{t.copyLabel}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}

            {isLoading && (
              <div
                aria-live="polite"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-3.5 py-3 text-xs font-medium text-[#64748B] dark:text-slate-300"
              >
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF] animate-bounce [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF] animate-bounce [animation-delay:140ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF] animate-bounce [animation-delay:280ms]" />
                </span>
                <span>{t.thinkingLabel}</span>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-amber-300 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/30 p-3 text-xs text-amber-950 dark:text-amber-200"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <div className="flex-1 space-y-2">
                    <p className="leading-relaxed">{errorMsg}</p>
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="inline-flex items-center gap-1 rounded border border-amber-400 dark:border-amber-700 px-2.5 py-1 text-[11px] font-semibold text-amber-950 dark:text-amber-100 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>{t.retryLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Composer */}
          <footer className="border-t border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(draft);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                maxLength={1000}
                disabled={isLoading}
                className="h-10 flex-1 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-3 text-base sm:text-xs text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-slate-500 focus:border-[#0A192F] dark:focus:border-[#2DD4BF] focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !draft.trim()}
                aria-label={t.sendLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0A192F] dark:bg-[#2DD4BF] text-[#F7F8FC] dark:text-[#060A14] hover:bg-[#112B52] dark:hover:bg-[#5EEAD4] transition-colors disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-2 text-[10.5px] leading-snug text-[#64748B] dark:text-slate-400">
              {t.disclaimer}
            </p>
          </footer>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
