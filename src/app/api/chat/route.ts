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
    
    console.log('Visualization detection:', {
      allUserMessages: allUserMessages.substring(0, 100),
      isVisualizationRequest,
      topic,
    });
    
    let visualizationSVG: string | null = null;
    
    if (isVisualizationRequest && topic) {
      console.log(`Visualization request detected for topic: ${topic}`);
      console.log('User message for parameter extraction:', allUserMessages.substring(0, 200));
      visualizationSVG = getVisualizationForTopic(topic, allUserMessages);
      console.log(`Visualization generated: ${visualizationSVG ? `Yes (${visualizationSVG.length} chars)` : 'No'}`);
    } else {
      console.log(`No visualization. isRequest=${isVisualizationRequest}, hasTopic=${!!topic}`);
    }

    // Get AI response
    console.log('Calling chatWithAI service...');
    const response = await chatWithAI(aiMessages);

    console.log('AI response received successfully');
    return NextResponse.json({
      message: response,
      visualization: visualizationSVG,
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
