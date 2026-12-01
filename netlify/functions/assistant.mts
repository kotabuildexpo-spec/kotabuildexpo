import { GoogleGenAI, ThinkingLevel } from '@google/genai';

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

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return jsonResponse(
        {
          error:
            'AI Assistant is not configured yet. Please add GEMINI_API_KEY in Netlify Site Settings > Environment Variables.',
        },
        503
      );
    }

    const body = (await req.json()) as { messages?: unknown };
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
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
      return jsonResponse({ error: 'Please enter a valid question for the Expo Assistant.' }, 400);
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
      return jsonResponse({ error: 'Received an empty response from the AI service.' }, 502);
    }

    return jsonResponse({ reply }, 200);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach the AI Assistant right now.';
    console.error('Netlify Assistant Function Error:', err);
    return jsonResponse({ error: message }, 500);
  }
}
