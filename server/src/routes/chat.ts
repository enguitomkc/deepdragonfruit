import { Router, Request, Response } from 'express';
import OpenAI from 'openai';
import { buildSystemPrompt } from '../prompts/system';
import { chatRateLimit } from '../middleware/rateLimit';

const router = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface ChatRequestBody {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  context: {
    disease: string;
    confidence: number;
    symptoms: string[];
  };
}

router.post('/', chatRateLimit, async (req: Request, res: Response) => {
  const { messages, context } = req.body as ChatRequestBody;

  if (!messages || !Array.isArray(messages) || !context) {
    res.status(400).json({ error: 'Invalid request body' });
    return;
  }

  if (messages.length > 50) {
    res.status(400).json({ error: 'Message history too long' });
    return;
  }

  const systemPrompt = buildSystemPrompt(context);

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  try {
    const stream = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      stream: true,
      max_tokens: 600,
      temperature: 0.7,
    });

    for await (const chunk of stream) {
      const data = JSON.stringify(chunk);
      res.write(`data: ${data}\n\n`);
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('[ChatRoute] OpenAI error:', err);
    res.write(`data: ${JSON.stringify({ error: 'AI service unavailable' })}\n\n`);
    res.end();
  }
});

export default router;
