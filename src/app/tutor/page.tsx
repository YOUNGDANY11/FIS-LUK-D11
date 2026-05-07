'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Send, Menu, MessageSquarePlus, BookOpen, Loader, Brain } from 'lucide-react';
import Visualization from '@/components/ui/visualization';
import { PHYSICS_TOPICS } from '@/utils/physics';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  visualization?: string;
  chartData?: any;
  timestamp: Date;
}

export default function TutorPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { addMessage, currentTopic, setCurrentTopic } = useAppStore();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Redirect if not authenticated (DISABLED FOR TESTING)
  // useEffect(() => {
  //   if (!authLoading && !user) {
  //     router.push('/auth/login');
  //   }
  // }, [user, authLoading, router]);

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  // Handle sending a message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            ...chatMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            {
              role: 'user',
              content: input,
            },
          ],
          topic: currentTopic,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      console.log('Chat response received:', {
        hasMessage: !!data.message,
        hasVisualization: !!data.visualization,
        visualizationLength: data.visualization?.length || 0,
      });


      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        visualization: data.visualization,
        chartData: data.chartData,
        timestamp: new Date(),
      };

      console.log('Adding assistant message with visualization:', assistantMessage.visualization ? 'YES' : 'NO');
      setChatMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: 'assistant',
        content: 'Disculpa, ocurrió un error. Por favor intenta de nuevo.',
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle new chat
  const handleNewChat = () => {
    setChatMessages([]);
    setCurrentTopic(null);
  };

  // Handle selecting a topic
  const handleSelectTopic = (topicKey: keyof typeof PHYSICS_TOPICS) => {
    setCurrentTopic(topicKey);
    const topic = PHYSICS_TOPICS[topicKey];
    const greeting = `Hola! Voy a ayudarte a aprender sobre ${topic.name}. ¿Hay algún concepto específico que quieras que expliquemos?`;
    
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: greeting,
      timestamp: new Date(),
    };

    setChatMessages([welcomeMessage]);
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="h-screen flex bg-gradient-to-br from-slate-900 via-slate-950 to-black">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } glass-dark border-r border-border transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-4 border-b border-border">
          <Link href="/" className="font-bold text-lg text-gradient">
            FIS-LUK-D11
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2"
            onClick={handleNewChat}
          >
            <MessageSquarePlus className="w-4 h-4" />
            Nuevo chat
          </Button>

          <div className="pt-4">
            <p className="text-xs font-semibold text-muted-foreground mb-2">TEMAS</p>
            {Object.entries(PHYSICS_TOPICS).map(([key, topic]) => (
              <button
                key={key}
                onClick={() => handleSelectTopic(key as keyof typeof PHYSICS_TOPICS)}
                className={`w-full text-left p-2 rounded-lg transition ${
                  currentTopic === key
                    ? 'bg-primary/20 border border-primary/50 text-foreground'
                    : 'hover:bg-primary/10 text-muted-foreground'
                }`}
              >
                <span className="mr-2">{topic.icon}</span>
                {topic.name}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-border space-y-2">
          <Link href="/dashboard">
            <Button variant="outline" className="w-full gap-2">
              <BookOpen className="w-4 h-4" />
              Dashboard
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="glass-dark border-b border-border p-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-primary/10 rounded-lg transition"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="text-center flex-1">
            <h1 className="font-semibold">
              {currentTopic
                ? PHYSICS_TOPICS[currentTopic as keyof typeof PHYSICS_TOPICS].name
                : 'Tutor de Física'}
            </h1>
            <p className="text-sm text-muted-foreground">Hablemos sobre física</p>
          </div>

          <Link href="/dashboard">
            <Button variant="ghost" size="sm">
              Perfil
            </Button>
          </Link>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Brain className="w-16 h-16 text-primary/50 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">¿Qué quieres aprender?</h2>
                <p className="text-muted-foreground mb-6">
                  Elige un tema o escribe tu pregunta sobre física
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(PHYSICS_TOPICS).map(([key, topic]) => (
                    <button
                      key={key}
                      onClick={() => handleSelectTopic(key as keyof typeof PHYSICS_TOPICS)}
                      className="p-3 glass-dark rounded-lg hover:border-primary/50 transition text-sm"
                    >
                      <span className="text-xl block mb-1">{topic.icon}</span>
                      {topic.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {chatMessages.map((message) => (
            <div key={message.id}>
              <div
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-sm lg:max-w-md xl:max-w-lg px-4 py-2 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'glass-dark rounded-bl-none'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
              {(() => {
                // SOLO mostrar si hay datos reales de la API
                if (message.chartData) {
                  console.log('Mostrando chartData:', message.chartData);
                  return (
                    <div className="flex justify-start mt-4 w-full">
                      <Visualization chartData={message.chartData} title={message.chartData.title} />
                    </div>
                  );
                }

                if (message.visualization) {
                  console.log('Mostrando visualization SVG');
                  return (
                    <div className="flex justify-start mt-4 w-full">
                      <Visualization svgCode={message.visualization} />
                    </div>
                  );
                }

                return null;
              })()}
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="glass-dark px-4 py-2 rounded-lg rounded-bl-none">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="glass-dark border-t border-border p-4">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              placeholder="Pregunta sobre cualquier concepto de física..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-input border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="btn-glow"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">
            La IA explicará conceptos, resolverá problemas y se adaptará a tu nivel
          </p>
        </div>
      </div>
    </div>
  );
}
