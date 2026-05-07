import Link from 'next/link';
import { ArrowRight, BookOpen, Brain, Zap, TrendingUp, MessageCircle, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col gap-0">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-dark">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-float"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-float" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-8 space-y-4">
              <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-medium">
                🚀 La revolución de la educación física
              </span>
              <h1 className="text-5xl sm:text-7xl font-bold leading-tight">
                Aprende Física con <span className="text-gradient">Inteligencia Artificial</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Un tutor IA que explica, razona, detecta errores y adapta el aprendizaje. Porque cada estudiante es único.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/auth/signup">
                <Button size="lg" className="gap-2 btn-glow">
                  Comenzar gratis
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline">
                  Descubre más
                </Button>
              </Link>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div className="glass-dark p-6 rounded-lg">
                <div className="text-3xl font-bold text-primary">100%</div>
                <p className="text-muted-foreground">Gratis y sin límites</p>
              </div>
              <div className="glass-dark p-6 rounded-lg">
                <div className="text-3xl font-bold text-secondary">∞</div>
                <p className="text-muted-foreground">Ejercicios infinitos</p>
              </div>
              <div className="glass-dark p-6 rounded-lg">
                <div className="text-3xl font-bold text-accent">24/7</div>
                <p className="text-muted-foreground">Disponible siempre</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Características principales</h2>
              <p className="text-xl text-muted-foreground">Todo lo que necesitas para dominar física</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="glass-dark p-8 rounded-xl hover:border-primary/50 transition-all duration-300">
                <Brain className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Tutor IA Conversacional</h3>
                <p className="text-muted-foreground">Chat tipo ChatGPT que actúa como un profesor real. Explica conceptos, razona paso a paso y se adapta a tu nivel.</p>
              </div>

              {/* Feature 2 */}
              <div className="glass-dark p-8 rounded-xl hover:border-primary/50 transition-all duration-300">
                <TrendingUp className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-2">Aprendizaje Adaptativo</h3>
                <p className="text-muted-foreground">El contenido se personaliza según tu progreso. La IA detecta debilidades y ajusta automáticamente la dificultad.</p>
              </div>

              {/* Feature 3 */}
              <div className="glass-dark p-8 rounded-xl hover:border-primary/50 transition-all duration-300">
                <Zap className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-2">Ejercicios Dinámicos</h3>
                <p className="text-muted-foreground">Quizzes inteligentes que se generan en tiempo real. Opción múltiple, verdadero/falso y ejercicios numéricos.</p>
              </div>

              {/* Feature 4 */}
              <div className="glass-dark p-8 rounded-xl hover:border-primary/50 transition-all duration-300">
                <MessageCircle className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Resolución Paso a Paso</h3>
                <p className="text-muted-foreground">No obtendrás solo la respuesta. La IA te enseña cómo pensar, verificar y resolver correctamente.</p>
              </div>

              {/* Feature 5 */}
              <div className="glass-dark p-8 rounded-xl hover:border-primary/50 transition-all duration-300">
                <BookOpen className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-2">Simulaciones Interactivas</h3>
                <p className="text-muted-foreground">Visualiza conceptos complejos. Simulaciones de gravedad, colisiones, movimiento y más.</p>
              </div>

              {/* Feature 6 */}
              <div className="glass-dark p-8 rounded-xl hover:border-primary/50 transition-all duration-300">
                <BarChart3 className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-2">Dashboard Completo</h3>
                <p className="text-muted-foreground">Visualiza tu progreso, estadísticas, XP, nivel y recomendaciones personalizadas de la IA.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 gradient-dark">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Cómo funciona</h2>
              <p className="text-xl text-muted-foreground">4 pasos simples para aprender física inteligentemente</p>
            </div>

            <div className="space-y-8">
              {/* Step 1 */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Inicia una conversación</h3>
                  <p className="text-muted-foreground">Pregunta lo que no entiendas, desde conceptos básicos hasta problemas complejos. El tutor IA responde como un profesor real.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-secondary">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Aprende paso a paso</h3>
                  <p className="text-muted-foreground">La IA explica sin dar respuestas directas. Detecta si algo no quedó claro y ajusta sus explicaciones.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-accent">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Práctica con ejercicios inteligentes</h3>
                  <p className="text-muted-foreground">Realiza quizzes que se adaptan a tu nivel. Cada error es una oportunidad para aprender mejor.</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Crece y domina</h3>
                  <p className="text-muted-foreground">Gana XP, sube de nivel, desbloquea logros. Tu progreso es visible y motivador.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Topics Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Temas de Física</h2>
              <p className="text-xl text-muted-foreground">Cobertura completa desde conceptos básicos hasta avanzados</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '⚙️', name: 'Mecánica', desc: 'Movimiento, velocidad, fuerzas' },
                { icon: '⚡', name: 'Energía', desc: 'Cinética, potencial, trabajo' },
                { icon: '🔌', name: 'Electricidad', desc: 'Voltaje, corriente, ley de Ohm' },
                { icon: '〰️', name: 'Ondas', desc: 'Sonido, luz, frecuencia' },
              ].map((topic) => (
                <div key={topic.name} className="glass-dark p-8 rounded-xl text-center hover:border-primary/50 transition-all">
                  <div className="text-4xl mb-3">{topic.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{topic.name}</h3>
                  <p className="text-sm text-muted-foreground">{topic.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 gradient-dark border-t border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">¿Listo para dominar física?</h2>
            <p className="text-xl text-muted-foreground mb-8">Comienza tu viaje de aprendizaje hoy. Totalmente gratis.</p>
            <Link href="/auth/signup">
              <Button size="lg" className="gap-2 btn-glow">
                Iniciar sesión gratis
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
