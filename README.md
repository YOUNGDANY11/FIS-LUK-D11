# PhysicsAI - Plataforma Educativa de Física con IA

Una plataforma educativa moderna, profesional y completamente funcional para aprender física mediante inteligencia artificial conversacional y aprendizaje adaptativo.

## 🚀 Características Principales

- **Tutor IA Conversacional**: Chat tipo ChatGPT que actúa como un profesor real
- **Aprendizaje Adaptativo**: La IA detecta debilidades y ajusta el contenido automáticamente
- **Ejercicios Dinámicos**: Quizzes inteligentes generados en tiempo real
- **Resolución Paso a Paso**: La IA enseña cómo pensar y resolver problemas
- **Simulaciones Interactivas**: Visualizaciones con Matter.js
- **Dashboard Completo**: Progreso, estadísticas, XP y logros
- **Autenticación Segura**: Con Supabase Auth
- **Diseño Premium**: Futurista, minimalista y responsive

## 📋 Stack Tecnológico

### Frontend
- **Next.js 15** - React framework con App Router
- **TypeScript** - Tipado estático
- **TailwindCSS** - Estilos modernos
- **shadcn/ui** - Componentes reutilizables
- **Framer Motion** - Animaciones fluidas
- **Lucide React** - Iconos profesionales

### Backend
- **Next.js API Routes** - Backend serverless
- **Node.js** - Runtime

### Base de Datos
- **Supabase PostgreSQL** - Base de datos relacional
- **Supabase Auth** - Autenticación

### IA
- **OpenRouter API** - Acceso a múltiples modelos
- **DeepSeek, Mistral, Llama** - Modelos gratuitos

### Hosting
- **Vercel** - Despliegue gratuito

### Simulaciones
- **Matter.js** - Motor de física 2D

## 🛠️ Instalación

### 1. Clonar el Repositorio

```bash
git clone <repo-url>
cd physicsai
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Copia `.env.example` a `.env.local` y completa los valores:

```bash
cp .env.example .env.local
```

#### Variables Requeridas:

**Supabase:**
```
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
```

Obtén estos valores en [Supabase Dashboard](https://app.supabase.com)

**OpenRouter API:**
```
OPENROUTER_API_KEY=sk-or-v1-...
NEXT_PUBLIC_OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
```

Obtén la clave en [OpenRouter](https://openrouter.ai)

**URLs:**
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Configurar Base de Datos

#### Crear Tablas en Supabase:

```sql
-- Users (Supabase Auth maneja esto automáticamente)
-- Pero puedes crear una tabla de perfil:

CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Progress
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users NOT NULL,
  topic VARCHAR(50) NOT NULL,
  level VARCHAR(50) DEFAULT 'beginner',
  xp INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  last_activity TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Chat History
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users NOT NULL,
  role VARCHAR(50) NOT NULL,
  content TEXT NOT NULL,
  topic VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Quizzes
CREATE TABLE quizzes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users NOT NULL,
  topic VARCHAR(50) NOT NULL,
  score INTEGER,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Achievements
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users NOT NULL,
  name VARCHAR(100),
  description TEXT,
  icon TEXT,
  earned_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- Users can only see their own data
CREATE POLICY "Users can view their own progress" ON user_progress
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress" ON user_progress
FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress" ON user_progress
FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### 5. Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

## 🌐 Temas de Física Disponibles

### Mecánica ⚙️
- Movimiento y Cinemática
- Velocidad y Aceleración
- Fuerzas y Leyes de Newton
- Movimiento Circular

### Energía ⚡
- Energía Cinética
- Energía Potencial
- Trabajo y Potencia
- Conservación de Energía

### Electricidad 🔌
- Carga Eléctrica
- Voltaje y Corriente
- Resistencia y Ley de Ohm
- Circuitos Eléctricos

### Ondas 〰️
- Propiedades de las Ondas
- Sonido y Acústica
- Luz y Óptica
- Interferencia y Difracción

## 📚 Estructura del Proyecto

```
src/
├── app/
│   ├── api/
│   │   └── chat/              # API de chat
│   ├── auth/
│   │   ├── login/             # Página de login
│   │   └── signup/            # Página de registro
│   ├── dashboard/             # Dashboard de estudiante
│   ├── tutor/                 # Tutor IA
│   ├── layout.tsx             # Layout principal
│   └── page.tsx               # Home page
├── components/
│   ├── ui/                    # Componentes shadcn
│   ├── layout/                # Layout components
│   ├── tutor/                 # Tutor components
│   └── dashboard/             # Dashboard components
├── hooks/
│   └── useAuth.ts             # Hook de autenticación
├── lib/
│   ├── supabase.ts            # Cliente Supabase
│   └── store.ts               # Zustand store
├── services/
│   └── ai.ts                  # Servicio de IA
├── styles/
│   └── globals.css            # Estilos globales
├── types/
│   └── index.ts               # TypeScript types
└── utils/
    ├── helpers.ts             # Utilidades generales
    └── physics.ts             # Utilidades de física
```

## 🔐 Autenticación

La aplicación usa **Supabase Auth** para autenticación segura.

### Registro
1. Usuario proporciona: Nombre, Email, Contraseña
2. Supabase valida y crea la cuenta
3. Se redirige al dashboard

### Login
1. Usuario ingresa Email y Contraseña
2. Supabase verifica credenciales
3. Se crea sesión y se redirige al dashboard

### Logout
- Se elimina la sesión de Supabase
- Se redirige a la home page

## 🤖 IA Tutor

### Funcionamiento

1. **Detección de Nivel**: La IA analiza respuestas y detecta si el estudiante es beginner, intermediate o advanced

2. **Explicaciones Adaptadas**: 
   - Ajusta lenguaje y complejidad
   - Usa ejemplos relevantes
   - Formula preguntas verificadoras

3. **Resolución Paso a Paso**:
   - NO da la respuesta directa
   - Guía el pensamiento
   - Verifica comprensión

4. **Detección de Errores**:
   - Identifica errores conceptuales
   - Explica por qué está mal
   - Enseña el concepto correcto

### Modelos de IA

La aplicación usa modelos gratuitos a través de OpenRouter:

- **DeepSeek**: Excelente para razonamiento
- **Mistral**: Bueno para respuestas rápidas
- **Llama**: Versátil y confiable

## 🚀 Despliegue a Producción

### 1. Preparar para Vercel

```bash
npm run build
```

### 2. Conectar Repositorio a Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en "New Project"
3. Importa tu repositorio de GitHub
4. Vercel detectará automáticamente Next.js

### 3. Configurar Variables de Entorno en Vercel

En el dashboard de Vercel:
1. Ve a "Settings" → "Environment Variables"
2. Agrega todas las variables de `.env.local`

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
OPENROUTER_API_KEY
NEXT_PUBLIC_OPENROUTER_BASE_URL
NEXT_PUBLIC_APP_URL (production URL)
```

### 4. Deploy

```bash
git push
```

Vercel automáticamente construirá y desplegará.

## 📊 Performance

- ⚡ **Next.js Server Components**: Reduce JavaScript en el cliente
- 🎯 **Code Splitting**: Carga solo lo necesario
- 🖼️ **Image Optimization**: Imágenes optimizadas automáticamente
- 🔄 **Streaming**: Renderizado progresivo
- 📦 **Bundle Size**: ~200KB gzipped

## 🔒 Seguridad

- ✅ **Row Level Security (RLS)** en Supabase
- ✅ **API Key en servidor** (no expuesto)
- ✅ **CORS configurado** correctamente
- ✅ **Validación de entrada** en formularios
- ✅ **Sanitización** de contenido

## 📱 Responsive

- Funciona perfecto en móviles
- Interfaz adaptativa
- Sidebar colapsible
- Touch-friendly

## 🎨 Personalización

### Cambiar Colores

Edita `src/styles/globals.css` y `tailwind.config.ts`:

```css
--primary: 219 100% 60%;        /* Azul */
--secondary: 280 85% 55%;       /* Púrpura */
--accent: 219 100% 60%;         /* Acentos */
```

### Agregar Más Temas

En `src/utils/physics.ts`:

```typescript
export const PHYSICS_TOPICS = {
  // ... temas existentes
  astrofisica: {
    name: 'Astrofísica',
    icon: '🌌',
    concepts: ['...'],
  },
};
```

## 🐛 Troubleshooting

### Error: "Supabase keys not configured"
- Verifica que `.env.local` exista y tenga las keys correctas
- Las keys deben estar sin espacios

### Error: "OpenRouter API key invalid"
- Verifica la key en [OpenRouter](https://openrouter.ai)
- Asegúrate de estar usando la key correcta (no el modelo)

### Chat no responde
- Verifica que las variables de entorno estén configuradas
- Revisa la consola para errores
- Verifica conexión a internet

## 📞 Soporte

Para preguntas o problemas:
1. Revisa la sección de Troubleshooting
2. Revisa los logs de consola
3. Crea un issue en GitHub

## 📄 Licencia

MIT License - Uso libre para propósitos educativos y comerciales

## 🙏 Créditos

- [Next.js](https://nextjs.org)
- [Supabase](https://supabase.com)
- [TailwindCSS](https://tailwindcss.com)
- [OpenRouter](https://openrouter.ai)
- [shadcn/ui](https://ui.shadcn.com)

---

**PhysicsAI** - Aprende Física con Inteligencia Artificial 🚀
