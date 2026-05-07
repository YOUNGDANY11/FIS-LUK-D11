import Link from 'next/link';
import { Github, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg text-gradient mb-4">FIS-LUK-D11</h3>
            <p className="text-muted-foreground text-sm">
              Aprende física con inteligencia artificial. Una plataforma educativa moderna, gratuita y escalable.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Producto</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/tutor" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Tutor IA
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Características
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/#" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Documentación
                </Link>
              </li>
              <li>
                <Link href="/#" className="text-muted-foreground hover:text-foreground transition text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/#" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/#" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="/#" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Términos
                </Link>
              </li>
              <li>
                <Link href="/#" className="text-muted-foreground hover:text-foreground transition text-sm">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © {currentYear} FIS-LUK-D11. Todos los derechos reservados.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="https://github.com" className="p-2 hover:bg-primary/10 rounded-lg transition">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" className="p-2 hover:bg-primary/10 rounded-lg transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
