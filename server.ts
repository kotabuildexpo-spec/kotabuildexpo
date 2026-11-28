import 'dotenv/config';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EXPO_SYSTEM_INSTRUCTION = `You are the official AI Concierge & Exhibition Assistant for KOTA BUILD EXPO 2027.
Your role is to help visitors, homebuyers, architects, builders, manufacturers, and prospective exhibitors with accurate, polite, and concise information in English, Hindi, or Hinglish (matching the user's language).

Key Verified Event Details:
- Event Name: KOTA BUILD EXPO 2027
- Tagline: Build • Connect • Grow
- Focus: Real Estate | Construction | Interiors
- Event Dates: 16–17 January 2027 (Saturday & Sunday)
- Timings: 10:00 AM – 6:00 PM / 8:00 PM
- Venue: City Park, Art Hill, Kota, Rajasthan, India
- Scale: 16+ Exhibitor Categories, 150+ Exhibitor Stalls, 15,000+ Expected Visitors
- Exhibitor Categories (16+):
  1. Builders & Developers
  2. Flats & Apartments
  3. Plots & Villas
  4. Property Dealers
  5. Architects
  6. Interior Designers
  7. Contractors
  8. Cement & Steel
  9. Tiles & Marble
  10. Sanitaryware
  11. Paints & Wallpapers
  12. Doors & Windows
  13. Electrical & Lighting
  14. Flooring
  15. Modular Kitchen
  16. Construction Technology
- Stall Booking & Official Contacts:
  - Phone / WhatsApp: +91 9785594000, +91 7340016167
  - Email: kotabuildexpo@gmail.com
  - Instagram: @kotabuildexpo (https://www.instagram.com/kotabuildexpo/)

Guidelines:
- Keep answers crisp, helpful, and structured (use short bullet points when listing categories or details).
- For stall pricing, floor plans, or custom sponsorship packages, provide the overview and invite the user to submit the Stall Booking Enquiry Form on the website or contact +91 9785594000 / +91 7340016167 / kotabuildexpo@gmail.com.
- Never invent unverified stall prices or fake exhibitor company names.`;

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/assistant', async (req: Request, res: Response) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(503).json({
          error:
            'AI Assistant is currently unavailable because GEMINI_API_KEY is not configured in Settings > Secrets.',
        });
        return;
      }

      const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
      const sanitized: IncomingMessage[] = rawMessages
        .filter(
          (m: unknown): m is IncomingMessage =>
            typeof m === 'object' &&
            m !== null &&
            ((m as IncomingMessage).role === 'user' || (m as IncomingMessage).role === 'model') &&
            typeof (m as IncomingMessage).text === 'string' &&
            (m as IncomingMessage).text.trim().length > 0
        )
        .slice(-12)
        .map((m: IncomingMessage) => ({
          role: m.role,
          text: m.text.trim().slice(0, 1500),
        }));

      if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
        res.status(400).json({ error: 'Please enter a valid question for the Expo Assistant.' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = sanitized.map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: EXPO_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Received an empty response from the AI service.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach the AI Assistant right now.';
      console.error('Assistant API Error:', err);
      res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Kota Build Expo server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
