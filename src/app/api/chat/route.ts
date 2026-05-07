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
    
    // CONTEXTO COMPLETO: incluir TODOS los mensajes (usuario + IA) para extraer ejemplos anteriores
    const fullContext = messages.map((msg: any) => `${msg.role}: ${msg.content}`).join('\n\n');
    
    const isVisualizationRequest = detectVisualizationRequest(allUserMessages);
    
    // También detectar si menciona conceptos de física + palabras de gráfica
    const physicsKeywords = /energía|energia|cinética|cinetica|potencial|velocidad|aceleración|aceleracion|posición|posicion|ohm|corriente|voltaje|resistencia|onda|frecuencia|amplitud/i;
    const graphKeywords = /gráfica|grafica|chart|graph|plot|datos|data|vs|versus|función|funcion|ejemplo|example|muestra|show/i;
    const shouldTryVisualization = isVisualizationRequest || (physicsKeywords.test(allUserMessages) && graphKeywords.test(allUserMessages));
    const lastUserMessage = messages.filter((msg: any) => msg.role === 'user').pop()?.content || '';
    
    console.log('Visualization detection:', {
      isVisualizationRequest,
      shouldTryVisualization,
      lastUserMessage: lastUserMessage.substring(0, 100),
      topic,
    });
    
    let visualizationSVG: string | null = null;
    
    if (shouldTryVisualization) {
      console.log(`🎨 Intentando generar visualización...`);
      console.log('User message for parameter extraction:', lastUserMessage.substring(0, 200));
      // Pasar el contexto completo para extraer valores de ejemplos anteriores
      visualizationSVG = getVisualizationForTopic(topic || '', lastUserMessage, fullContext);
      console.log(`Visualization generated: ${visualizationSVG ? `✅ Yes (${visualizationSVG.length} chars)` : '❌ No'}`);
    } else {
      console.log(`❌ No visualization request detected`);
    }

    // Get AI response
    console.log('Calling chatWithAI service...');
    const response = await chatWithAI(aiMessages);

    let chartData = null;
    
    // PRIORIDAD 1: Usar el JSON generado desde getVisualizationForTopic si existe
    if (visualizationSVG) {
      try {
        chartData = JSON.parse(visualizationSVG);
        console.log('✅ Using generated visualization JSON:', {
          type: chartData.type,
          title: chartData.title,
          dataPoints: chartData.data?.length || 0,
        });
      } catch (e) {
        console.warn('❌ Error parsing generated visualization:', e);
        console.log('Raw visualizationSVG:', visualizationSVG?.substring(0, 200));
      }
    }
    
    // PRIORIDAD 2: Buscar JSON válido en la respuesta de la IA (solo si no hay generado)
    if (!chartData && typeof response === 'string') {
      // Buscar bloques de código JSON primero (más específico)
      const jsonMatch = response.match(/```json[\s\r\n]*([\s\S]*?)[\r\n]*```/);
      if (jsonMatch) {
        try {
          chartData = JSON.parse(jsonMatch[1]);
          console.log('✅ Parsed JSON from AI response block');
        } catch (e) {
          console.warn('❌ Could not parse JSON from AI code block:', e);
        }
      }
    }
    
    // PRIORIDAD 3: Buscar JSON en el mensaje del usuario si no se encontró en la IA
    if (!chartData && allUserMessages) {
      const userJsonMatch = allUserMessages.match(/```json[\s\r\n]*([\s\S]*?)[\r\n]*```/);
      if (userJsonMatch) {
        try {
          chartData = JSON.parse(userJsonMatch[1]);
          console.log('✅ Parsed JSON from user message');
        } catch (e) {
          console.warn('❌ Could not parse JSON from user message:', e);
        }
      }
    }

    console.log('Final chartData:', chartData ? 'YES' : 'NO', chartData ? { type: chartData.type, title: chartData.title } : null);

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
