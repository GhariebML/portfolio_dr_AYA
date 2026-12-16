import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { buildPortfolioSystemInstruction, suggestRelatedRoutes } from './src/utils/chatContext';
import type { Language } from './src/data/translations';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

let sharedAiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!sharedAiClient) {
    sharedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return sharedAiClient;
}

interface IncomingMessage {
  role: 'user' | 'assistant';
  text: string;
}

function isOverloadOrTransient(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const maybeStatus =
    (err as { status?: number; statusCode?: number; code?: number }).status ??
    (err as { statusCode?: number }).statusCode ??
    (err as { code?: number }).code;
  if (typeof maybeStatus === 'number' && (maybeStatus === 429 || maybeStatus === 503 || maybeStatus >= 500)) {
    return true;
  }
  const msg = String((err as { message?: string }).message ?? '').toLowerCase();
  return (
    msg.includes('high demand') ||
    msg.includes('service_unavailable') ||
    msg.includes('timeout') ||
    msg.includes('aborted') ||
    msg.includes('econnreset') ||
    msg.includes('unavailable')
  );
}

async function createInteractionWithFallback(
  ai: GoogleGenAI,
  messages: IncomingMessage[],
  lang: Language,
  currentRoute: string
) {
  const systemInstruction = buildPortfolioSystemInstruction(lang, currentRoute);
  const input =
    messages.length === 1
      ? messages[0].text
      : messages.map((m) => ({
          type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
          content: [{ type: 'text' as const, text: m.text }],
        }));

  // Try primary model (gemini-4-hydrogen) with a bounded 9s timeout so transient 503 retry loops don't stall chat UX
  const primaryController = new AbortController();
  const primaryTimer = setTimeout(() => primaryController.abort(), 9000);
  try {
    return await ai.interactions.create(
      {
        model: 'gemini-4-hydrogen',
        input: input as never,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      },
      { signal: primaryController.signal } as never
    );
  } catch (err) {
    if (!isOverloadOrTransient(err)) {
      throw err;
    }
    // Real Gemini Interactions API fallback to gemini-3.5-flash-lite during transient gemini-4-hydrogen 503 spikes
    return await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input: input as never,
      system_instruction: systemInstruction,
      store: false,
    });
  } finally {
    clearTimeout(primaryTimer);
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    const body = req.body as {
      messages?: unknown;
      lang?: unknown;
      currentRoute?: unknown;
    };

    const lang: Language = body?.lang === 'ar' ? 'ar' : 'en';
    const currentRoute =
      typeof body?.currentRoute === 'string' && body.currentRoute.startsWith('/')
        ? body.currentRoute.slice(0, 64)
        : '/';

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({
        error:
          lang === 'ar'
            ? 'يرجى إدخال سؤال صالح قبل الإرسال.'
            : 'Please enter a valid question before sending.',
        code: 'INVALID_INPUT',
      });
      return;
    }

    const sanitized: IncomingMessage[] = [];
    for (const raw of body.messages.slice(-12)) {
      if (!raw || typeof raw !== 'object') continue;
      const role = (raw as { role?: unknown }).role;
      const text = (raw as { text?: unknown }).text;
      if ((role === 'user' || role === 'assistant') && typeof text === 'string') {
        const trimmed = text.trim().slice(0, 1500);
        if (trimmed.length > 0) {
          sanitized.push({ role, text: trimmed });
        }
      }
    }

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
      res.status(400).json({
        error:
          lang === 'ar'
            ? 'تعذّر قراءة نص السؤال. يرجى إعادة المحاولة.'
            : 'Unable to process the message. Please try again.',
        code: 'INVALID_MESSAGES',
      });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          lang === 'ar'
            ? 'خدمة المساعد الذكي غير مهيأة حالياً على الخادم. يرجى المحاولة لاحقاً أو التواصل مباشرة عبر البريد الأكاديمي الرسمي.'
            : 'The academic assistant service is not configured on the server right now. Please try again later or reach out via official academic email.',
        code: 'SERVICE_UNAVAILABLE',
      });
      return;
    }

    try {
      const interaction = await createInteractionWithFallback(ai, sanitized, lang, currentRoute);
      const reply = interaction.output_text?.trim();

      if (!reply) {
        res.status(502).json({
          error:
            lang === 'ar'
              ? 'لم يتمكن المساعد من توليد رد واضح حالياً. يرجى إعادة صياغة السؤال.'
              : 'The assistant could not generate a clear response right now. Please try rephrasing your question.',
          code: 'EMPTY_RESPONSE',
        });
        return;
      }

      const lastUserText = sanitized[sanitized.length - 1].text;
      const suggestedRoutes = suggestRelatedRoutes(`${lastUserText} ${reply}`, lang);

      res.json({ reply, suggestedRoutes });
    } catch (err) {
      console.error('[portfolio-chat] Gemini API error:', err);
      const status =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 502;
      const httpStatus = status === 429 ? 429 : status === 400 ? 400 : 502;

      res.status(httpStatus).json({
        error:
          httpStatus === 429
            ? lang === 'ar'
              ? 'تجاوز المساعد الحد المؤقت للطلبات. يرجى الانتظار بضع لحظات ثم إعادة المحاولة.'
              : 'The assistant is currently handling high demand. Please wait a moment and try again.'
            : lang === 'ar'
              ? 'تعذّر الاتصال بخدمة المساعد الأكاديمي مؤقتاً. يرجى المحاولة مجدداً.'
              : 'Unable to reach the academic assistant service temporarily. Please try again.',
        code: httpStatus === 429 ? 'RATE_LIMITED' : 'UPSTREAM_ERROR',
      });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Academic portfolio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
