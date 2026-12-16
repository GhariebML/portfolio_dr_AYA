import { GoogleGenAI } from '@google/genai';
import type { Language } from '../src/data/translations.js';
import { buildPortfolioSystemInstruction, suggestRelatedRoutes } from '../src/utils/chatContext.js';
import { answerFromVerifiedDossier } from '../src/utils/localPortfolioAgent.js';

interface IncomingMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}) as {
    messages?: unknown;
    lang?: unknown;
    currentRoute?: unknown;
  };

  const lang: Language = body?.lang === 'ar' ? 'ar' : 'en';
  const currentRoute =
    typeof body?.currentRoute === 'string' && body.currentRoute.startsWith('/')
      ? body.currentRoute.slice(0, 64)
      : '/';

  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const cleaned: IncomingMessage[] = rawMessages
    .filter(
      (m): m is IncomingMessage =>
        Boolean(m) &&
        typeof m === 'object' &&
        ((m as IncomingMessage).role === 'user' || (m as IncomingMessage).role === 'assistant') &&
        typeof (m as IncomingMessage).text === 'string' &&
        (m as IncomingMessage).text.trim().length > 0
    )
    .slice(-10)
    .map((m) => ({
      role: m.role,
      text: m.text.trim().slice(0, 1400),
    }));

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return res.status(400).json({
      error: lang === 'ar' ? 'يرجى كتابة سؤال صالح.' : 'Please enter a valid question.',
    });
  }

  const lastUserText = cleaned[cleaned.length - 1].text;
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    const localAnswer = answerFromVerifiedDossier(lastUserText, lang, currentRoute);
    return res.status(200).json({
      reply: localAnswer.reply,
      suggestedRoutes: localAnswer.suggestedRoutes,
      source: 'verified-dossier',
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const systemInstruction = buildPortfolioSystemInstruction(lang, currentRoute);
    const contents = cleaned.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction,
        temperature: 0.25,
      },
    });

    const replyText = (response.text ?? '').trim();
    if (!replyText) {
      const fallback = answerFromVerifiedDossier(lastUserText, lang, currentRoute);
      return res.status(200).json(fallback);
    }

    const suggestedRoutes = suggestRelatedRoutes(`${lastUserText} ${replyText}`, lang);
    return res.status(200).json({
      reply: replyText,
      suggestedRoutes,
      source: 'gemini',
    });
  } catch {
    const fallback = answerFromVerifiedDossier(lastUserText, lang, currentRoute);
    return res.status(200).json({
      reply: fallback.reply,
      suggestedRoutes: fallback.suggestedRoutes,
      source: 'verified-dossier-fallback',
    });
  }
}
