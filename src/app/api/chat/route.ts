import { chatWithAI, AIMessage, detectVisualizationRequest, getVisualizationForTopic } from '@/services/ai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    console.log('Chat API request received');
    
    const body = await request.json();
    const { messages, topic } = body;

    if (!messages || !Array.isArray(messages)) {
      console.warn('Invalid messages format received');
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      );
    }

    console.log(`Processing ${messages.length} messages`);

    // Convert messages to AIMessage format
    const aiMessages: AIMessage[] = messages.map((msg: any) => ({
      role: msg.role || 'user',
      content: msg.content || '',
    }));

    // Check if user has requested a visualization anywhere in the conversation
    const allUserMessages = messages.filter((msg: any) => msg.role === 'user').map((msg: any) => msg.content).join(' ');
    const isVisualizationRequest = detectVisualizationRequest(allUserMessages);
    
    // Para extracción de parámetros, usar SOLO el último mensaje del usuario
    const lastUserMessage = messages.filter((msg: any) => msg.role === 'user').pop()?.content || '';
    
    console.log('Visualization detection:', {
      lastUserMessage: lastUserMessage.substring(0, 100),
      isVisualizationRequest,
      topic,
    });
    
    let visualizationSVG: string | null = null;
    
    if (isVisualizationRequest && topic) {
      console.log(`Visualization request detected for topic: ${topic}`);
      console.log('User message for parameter extraction:', lastUserMessage.substring(0, 200));
      visualizationSVG = getVisualizationForTopic(topic, lastUserMessage);
      console.log(`Visualization generated: ${visualizationSVG ? `Yes (${visualizationSVG.length} chars)` : 'No'}`);
    } else {
      console.log(`No visualization. isRequest=${isVisualizationRequest}, hasTopic=${!!topic}`);
    }

    // Get AI response
    console.log('Calling chatWithAI service...');
    const response = await chatWithAI(aiMessages);

    // Extraer datos JSON para gráfica
    let chartData = null;
    
    // PRIORIDAD 1: Usar el JSON generado desde getVisualizationForTopic si existe
    if (visualizationSVG) {
      try {
        chartData = JSON.parse(visualizationSVG);
        console.log('Using generated visualization JSON');
      } catch (e) {
        console.warn('Error parsing generated visualization:', e);
      }
    }
    
    // PRIORIDAD 2: Buscar JSON válido en la respuesta de la IA (solo si no hay generado)
    if (!chartData && typeof response === 'string') {
      // Buscar bloques de código JSON primero (más específico)
      const jsonMatch = response.match(/```json[\s\r\n]*([\s\S]*?)[\r\n]*```/);
      if (jsonMatch) {
        try {
          chartData = JSON.parse(jsonMatch[1]);
          console.log('Parsed JSON from AI response block');
        } catch (e) {
          console.warn('Could not parse JSON from AI code block:', e);
        }
      }
    }
    
    // PRIORIDAD 3: Buscar JSON en el mensaje del usuario si no se encontró en la IA
    if (!chartData && allUserMessages) {
      const userJsonMatch = allUserMessages.match(/```json[\s\r\n]*([\s\S]*?)[\r\n]*```/);
      if (userJsonMatch) {
        try {
          chartData = JSON.parse(userJsonMatch[1]);
          console.log('Parsed JSON from user message');
        } catch (e) {
          console.warn('Could not parse JSON from user message:', e);
        }
      }
    }

    console.log('AI response received successfully');
    
    // Limpiar JSON de la respuesta de la IA si existe
    let cleanedResponse = response;
    if (typeof response === 'string') {
      // Remover bloques de código JSON/code
      cleanedResponse = response
        .replace(/```json[\s\r\n]*([\s\S]*?)[\r\n]*```/g, '')
        .replace(/```[\s\r\n]*([\s\S]*?)[\r\n]*```/g, '');
      
      // Remover JSON incrustado: {... que empieza después de un punto o nueva línea
      cleanedResponse = cleanedResponse
        .replace(/\n\s*\{[\s\S]*\}/g, '')
        .trim();
    }
    
    return NextResponse.json({
      message: cleanedResponse,
      visualization: visualizationSVG,
      chartData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Chat API error:', {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    
    return NextResponse.json(
      {
        error: 'Failed to process chat message',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
