import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import path from 'path';
import { createServer as createViteServer } from 'vite';

dotenv.config({ path: '.env.local' });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Gemini AI SDK
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Initialize Supabase Backend Client
const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// SMART AI CHAT ENDPOINT WITH LIVE CRM CONTEXT
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message, crmContext } = req.body;

    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is missing in .env.local' });
    }

    const systemInstruction = `
You are AuraAI, an elite AI Copilot integrated directly inside AuraCRM.
You assist freelancers, agencies, and sales teams with customer lifecycles, pipeline automation, lead conversions, email drafting, and sales analytics.

HERE IS THE USER'S LIVE CRM DATABASE CONTEXT:
- Total Deals: ${crmContext?.deals?.length || 0}
- Total Contacts: ${crmContext?.contacts?.length || 0}
- Total Tasks: ${crmContext?.tasks?.length || 0}
- Live Deals Data: ${JSON.stringify(crmContext?.deals || [])}
- Live Contacts Data: ${JSON.stringify(crmContext?.contacts || [])}
- Live Tasks Data: ${JSON.stringify(crmContext?.tasks || [])}

RULES:
1. Answer questions specifically using the real CRM data provided above when applicable.
2. Be professional, concise, proactive, and action-oriented.
3. Format output cleanly using Markdown (bold text, bullet points, headers).
4. If drafting emails or messages, make them high-converting and personalized to the contact's name and role.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini AI Error:', error);
    res.status(500).json({ error: error.message || 'AI request failed' });
  }
});

// Start Express + Vite Server
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`🚀 AuraCRM Server with Smart Gemini AI running on http://localhost:${PORT}`);
  });
}

start();