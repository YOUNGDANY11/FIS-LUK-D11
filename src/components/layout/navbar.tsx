'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-dark border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-gradient">
            FIS-LUK-D11
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition">
              Características
            </Link>
            <Link href="/#how-it-works" className="text-muted-foreground hover:text-foreground transition">
              Cómo funciona
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard">
                  <Button variant="outline">Dashboard</Button>
                </Link>
                <Link href="/tutor">
                  <Button className="btn-glow">Ir al Tutor</Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/auth/login">
                  <Button variant="ghost">Iniciar sesión</Button>
                </Link>
                <Link href="/auth/signup">
                  <Button className="btn-glow">Registrarse</Button>
                </Link>
              </div>
            )}
            <button
              className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-4 border-t border-border pt-4">
            <Link href="#features" className="block text-muted-foreground hover:text-foreground transition">
              Características
            </Link>
            <Link href="/#how-it-works" className="block text-muted-foreground hover:text-foreground transition">
              Cómo funciona
            </Link>
            {!user && (
              <div className="flex flex-col gap-2 pt-2">
                <Link href="/auth/login">
                  <Button variant="outline" className="w-full">
                    Iniciar sesión
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button className="w-full btn-glow">Registrarse</Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
