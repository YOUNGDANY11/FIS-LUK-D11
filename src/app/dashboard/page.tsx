'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, Trophy, TrendingUp, MessageCircle } from 'lucide-react';
import { PHYSICS_TOPICS, calculateLevelFromXP, calculateNextLevelXP } from '@/utils/physics';
import { StudentStats } from '@/types';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading, logout } = useAuth();
  const [stats] = useState<StudentStats>({
    total_xp: 850,
    level: calculateLevelFromXP(850),
    topics_completed: 3,
    quizzes_completed: 12,
    current_streak: 5,
    achievements: 4,
  });
  const [isLoading, setIsLoading] = useState(authLoading);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
    setIsLoading(authLoading);
  }, [user, authLoading, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const currentLevel = stats.level;
  const nextLevelXP = calculateNextLevelXP(currentLevel);
  const currentLevelXP = calculateNextLevelXP(currentLevel - 1);
  const xpInLevel = stats.total_xp - currentLevelXP;
  const xpForLevel = nextLevelXP - currentLevelXP;
  const xpProgress = (xpInLevel / xpForLevel) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black">
      {/* Navbar */}
      <div className="glass-dark border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-gradient">
            FIS-LUK-D11
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.full_name || user.email}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Salir
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">
            Bienvenido, <span className="text-gradient">{user.full_name || 'Estudiante'}</span>
          </h1>
          <p className="text-muted-foreground">Aquí está tu progreso en FIS-LUK-D11</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Level Card */}
          <div className="glass-dark p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-muted-foreground">Nivel</h3>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-2">{currentLevel}</div>
            <div className="w-full bg-input rounded-full h-2 mb-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${xpProgress}%` }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground">
              {xpInLevel} / {xpForLevel} XP
            </p>
          </div>

          {/* Total XP Card */}
          <div className="glass-dark p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-muted-foreground">XP Total</h3>
              <TrendingUp className="w-5 h-5 text-secondary" />
            </div>
            <div className="text-3xl font-bold">{stats.total_xp}</div>
            <p className="text-xs text-muted-foreground mt-2">Experiencia acumulada</p>
          </div>

          {/* Streak Card */}
          <div className="glass-dark p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-muted-foreground">Racha</h3>
              <span className="text-2xl">🔥</span>
            </div>
            <div className="text-3xl font-bold">{stats.current_streak}</div>
            <p className="text-xs text-muted-foreground mt-2">Días consecutivos</p>
          </div>

          {/* Achievements Card */}
          <div className="glass-dark p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-muted-foreground">Logros</h3>
              <Trophy className="w-5 h-5 text-accent" />
            </div>
            <div className="text-3xl font-bold">{stats.achievements}</div>
            <p className="text-xs text-muted-foreground mt-2">Desbloqueados</p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Topics Progress */}
          <div className="lg:col-span-2 glass-dark p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-6">Temas Estudiados</h2>
            <div className="space-y-4">
              {Object.entries(PHYSICS_TOPICS).map(([key, topic]) => {
                const isCompleted = stats.topics_completed > Object.keys(PHYSICS_TOPICS).indexOf(key);
                return (
                  <div key={key} className="border border-border rounded-lg p-4 hover:border-primary/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold flex items-center gap-2">
                          <span className="text-xl">{topic.icon}</span>
                          {topic.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {topic.concepts.slice(0, 2).join(', ')}...
                        </p>
                      </div>
                      {isCompleted && <span className="text-green-500">✓</span>}
                    </div>
                    <div className="w-full bg-input rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          isCompleted ? 'bg-green-500' : 'bg-primary'
                        }`}
                        style={{ width: isCompleted ? '100%' : `${Math.random() * 70 + 20}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-dark p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-6">Acciones</h2>
            <div className="space-y-3">
              <Link href="/tutor" className="w-full">
                <Button className="w-full gap-2 btn-glow justify-start">
                  <MessageCircle className="w-4 h-4" />
                  Ir al Tutor
                </Button>
              </Link>

              <button className="w-full p-3 border border-border rounded-lg hover:bg-primary/10 transition text-left">
                <div className="font-semibold text-sm mb-1">📊 Ver Analytics</div>
                <p className="text-xs text-muted-foreground">Estadísticas detalladas</p>
              </button>

              <button className="w-full p-3 border border-border rounded-lg hover:bg-primary/10 transition text-left">
                <div className="font-semibold text-sm mb-1">🎯 Objetivos</div>
                <p className="text-xs text-muted-foreground">Metas de aprendizaje</p>
              </button>

              <button className="w-full p-3 border border-border rounded-lg hover:bg-primary/10 transition text-left">
                <div className="font-semibold text-sm mb-1">📚 Recursos</div>
                <p className="text-xs text-muted-foreground">Material de estudio</p>
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-dark p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-6">Actividad Reciente</h2>
          <div className="space-y-3">
            {[
              { action: 'Completaste quiz sobre Mecánica', time: 'Hace 2 horas', xp: '+50' },
              { action: 'Desbloqueaste el logro "Primer paso"', time: 'Hace 4 horas', xp: '+25' },
              { action: 'Estudiaste Energía Cinética', time: 'Hace 1 día', xp: '+30' },
              { action: 'Completaste 5 ejercicios en una racha', time: 'Hace 2 días', xp: '+100' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="text-sm">{item.action}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
                <span className="text-primary font-semibold">{item.xp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
