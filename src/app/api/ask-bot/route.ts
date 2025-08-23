import { NextRequest, NextResponse } from 'next/server';

interface BodyRequest {
  content: string;
  info: WeatherInfo;
  history: HistoryMessage[];
}

interface WeatherInfo {
  temperature: string;
  feels_like: string;
  description: string;
  location: string;
  risk_status: string;
  fps: string;
  coordinates: Coordinates;
}

interface Coordinates {
  lat: string;
  long: string;
}

interface HistoryMessage {
  content: string;     
  isBot: boolean;      
  date: string;
}

export async function POST(req: NextRequest) {
  const body: BodyRequest = await req.json();
  console.log('BODY RECEIVED:', body);
  const { content, info, history } = body;
  const infoMessage = {
    role: 'system',
    content: `Weather and skin risk information:
  Temperature: ${info.temperature}
  Feels like: ${info.feels_like}
  Description: ${info.description}
  Location: ${info.location}
  Risk status: ${info.risk_status}
  Recommended FPS: ${info.fps}
  Coordinates: lat ${info.coordinates.lat}, long ${info.coordinates.long}`,
  };

  const prompt = `Você é um assistente para pessoas com câncer de pele. Você tem informações do usuário para responder dúvidas.
Pergunta do usuário: ${content}. 
Responda de forma clara, curta e empática, com poucos emojis, sem formatação.`;

  const messages = history.map((msg) => ({
  role: msg.isBot ? 'assistant' : 'user',
  content: msg.content,
}));
  try {
    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.GROQ_KEY}`,
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: prompt },
            infoMessage,
            ...messages,
          ],
          model: 'openai/gpt-oss-20b',
          temperature: 1,
          max_completion_tokens: 8192,
          top_p: 1,
          stream: false,
          reasoning_effort: 'medium',
          stop: null,
        }),
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          reply: 'Erro ao buscar resposta IA',
          error: response.status,
        },
        { status: 500 }
      );
    }
    const data = await response.json();

    return NextResponse.json({
      content: data.choices?.[0]?.message?.content || 'Desculpe, não entendi.',
    });
  } catch (e) {
    return NextResponse.json(
      {
        reply: 'Erro ao buscar resposta IA',
        error: e instanceof Error ? e.message : e,
      },
      { status: 500 }
    );
  }
}
