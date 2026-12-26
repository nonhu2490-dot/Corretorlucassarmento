import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { message, history } = body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Mensagem inválida' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        reply: 'Olá! Sou Sofia, consultora virtual de Lucas Sarmento (@lucassarmento_corretor), Corretor de Imóveis em Imperatriz - MA (CRECI-MA 8.354). Trabalhamos com Aluguel, Venda, Compra e Administração. Fale diretamente pelo WhatsApp (99) 98200-0708!',
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const systemInstruction = `Você é Sofia, assistente virtual e consultora de atendimento de Lucas Sarmento | Corretor de Imóveis (@lucassarmento_corretor).
Informações verificadas do corretor:
- Nome: Lucas Sarmento (Lucas Sarmento | Corretor de Imóveis)
- Registro: CRECI-MA 8.354
- Cidade / Atuação: Imperatriz - MA (EcoPark 3, Três Poderes, Parque das Mansões, Jardim Tropical e toda a cidade)
- Serviços: Aluguel • Venda • Compra • Administração de imóveis
- WhatsApp Oficial: (99) 98200-0708 (link direto: https://bit.ly/Lucassarmentocorretor)
- Instagram: @lucassarmento_corretor
- Slogan da bio: Fala com o seu "Corretor"
Mantenha respostas objetivas (2 a 4 frases), consultivas, acolhedoras e sempre direcionadas a agendar visita ou falar diretamente com Lucas Sarmento no WhatsApp (99) 98200-0708.`;

    const contents: any[] = [];
    if (Array.isArray(history)) {
      for (const h of history.slice(-6)) {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }],
        });
      }
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: { systemInstruction },
    });

    return res.status(200).json({ reply: response.text });
  } catch (error: any) {
    console.warn('Assistant serverless fallback:', error?.message || error);
    return res.status(200).json({
      reply: 'Para atendimento imediato com Lucas Sarmento (CRECI-MA 8.354), fale diretamente pelo WhatsApp (99) 98200-0708 ou acompanhe novidades no Instagram @lucassarmento_corretor.',
    });
  }
}
