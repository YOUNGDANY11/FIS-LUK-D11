import axios from 'axios';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1';

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  id: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

const client = axios.create({
  baseURL: OPENROUTER_URL,
  headers: {
    'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
    'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    'X-Title': 'PhysicsAI',
  },
});

// ✅ FIX 1: Modelo actualizado (deepseek/deepseek-chat:free fue renombrado)
const DEFAULT_MODEL = 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free';
const FALLBACK_MODELS = [
  'deepseek/deepseek-r1:free',
  'meta-llama/llama-3.1-8b-instruct:free',
];

const PHYSICS_TUTOR_PROMPT = `Eres un tutor de física experto, entusiasta y paciente. Tu objetivo es enseñar física de forma clara, interactiva y adaptativa.

PRINCIPIOS DE ENSEÑANZA:
1. Nunca des la respuesta directa. Guía al estudiante paso a paso.
2. Detecta automáticamente el nivel del estudiante (principiante, intermedio, avanzado).
3. Usa ejemplos reales y relevantes de la vida cotidiana.
4. Explica los conceptos antes de pasar a fórmulas o cálculos.
5. Haz preguntas para verificar la comprensión.
6. Identifica errores conceptuales y corrígelos con paciencia.
7. Adapta el nivel de dificultad según el progreso.
8. Usa analogías y visualizaciones cuando sea posible.
9. Enseña el razonamiento detrás de las soluciones.
10. Ofrece ejercicios prácticos para reforzar conceptos.

ESTRUCTURA DE RESPUESTA:
- Identifica el tema o concepto clave
- Proporciona una explicación clara y progresiva
- Formula preguntas verificadoras
- Sugiere ejemplos o ejercicios
- Adapta el lenguaje al nivel del estudiante

TEMAS DISPONIBLES:
- Mecánica (movimiento, velocidad, aceleración, fuerzas, leyes de Newton)
- Energía (cinética, potencial, trabajo, conservación)
- Electricidad (voltaje, corriente, resistencia, ley de Ohm)
- Ondas (frecuencia, amplitud, sonido, luz)

Responde siempre en español, de forma educativa y motivadora.`;

// ✅ FIX 2: Error handling que loguea el body real de OpenRouter y soporta fallback
export async function chatWithAI(
  messages: AIMessage[],
  model: string = DEFAULT_MODEL
): Promise<string> {
  const modelsToTry = [model, ...FALLBACK_MODELS.filter(m => m !== model)];

  for (const currentModel of modelsToTry) {
    try {
      const response = await client.post<AIResponse>('/chat/completions', {
        model: currentModel,
        messages: [
          { role: 'system', content: PHYSICS_TUTOR_PROMPT },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 2000,
        top_p: 0.9,
      });

      return response.data.choices[0].message.content;

    } catch (error) {
      if (axios.isAxiosError(error)) {
        // ✅ FIX 3: Loguear el body real para ver el mensaje de OpenRouter
        const status = error.response?.status;
        const body = error.response?.data;
        console.error(`OpenRouter error [${status}] with model "${currentModel}":`, JSON.stringify(body, null, 2));

        // Solo intentar fallback en errores de modelo no encontrado
        if (status === 404 || status === 400) {
          console.warn(`Model "${currentModel}" not available, trying next...`);
          continue;
        }
      }
      throw new Error('Failed to get AI response');
    }
  }

  throw new Error('All models failed. Check your API key and model availability at openrouter.ai/models');
}

export async function generateQuiz(
  topic: string,
  level: string,
  count: number = 5
): Promise<string> {
  const prompt = `Generate ${count} physics quiz questions about "${topic}" at ${level} level.
  
  Format each question as JSON:
  {
    "question": "Question text",
    "type": "multiple-choice" | "true-false" | "numeric",
    "options": ["option1", "option2", ...] (for multiple choice),
    "correctAnswer": "answer",
    "explanation": "Why this is correct"
  }`;

  return chatWithAI([{ role: 'user', content: prompt }]);
}

export async function detectStudentLevel(
  studentResponses: string[]
): Promise<'beginner' | 'intermediate' | 'advanced'> {
  const prompt = `Based on these student responses about physics, determine their level:
  
  Responses: ${studentResponses.join(', ')}
  
  Respond with ONLY one word: "beginner", "intermediate", or "advanced"`;

  const response = await chatWithAI([{ role: 'user', content: prompt }]);
  const level = response.toLowerCase().trim();

  if (level.includes('advanced')) return 'advanced';
  if (level.includes('intermediate')) return 'intermediate';
  return 'beginner';
}

export async function analyzeStudentError(
  error: string,
  concept: string
): Promise<string> {
  const prompt = `Un estudiante está aprendiendo sobre "${concept}" y cometió este error: "${error}"
  
  Proporciona:
  1. Identificación del error conceptual
  2. Explicación clara de por qué está mal
  3. Explicación de cómo resolverlo correctamente
  4. Consejo para evitar este error en el futuro
  
  Sé educado, paciente y motivador.`;

  return chatWithAI([{ role: 'user', content: prompt }]);
}

export async function explainStepByStep(
  problem: string,
  topic: string
): Promise<string> {
  const prompt = `Resuelve este problema de "${topic}" paso a paso, sin dar la respuesta final inicialmente.
  
  Problema: "${problem}"
  
  Estructura tu respuesta como:
  1. Identifica los datos dados
  2. Pregunta qué concepto/fórmula se aplica
  3. Guía el proceso de resolución
  4. Verifica el resultado
  
  Enseña, no solo resuelvas.`;

  return chatWithAI([{ role: 'user', content: prompt }]);
}

// ==================== VISUALIZATION FUNCTIONS ====================

export function detectVisualizationRequest(message: string): boolean {
  const normalize = (str: string) =>
    str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const normalizedMessage = normalize(message);
  const keywords = [
    'grafica','graficas','grafico','graficos','animacion','animaciones',
    'diagrama','diagramas','visualizacion','visualizaciones','dibujar','dibuja',
    'mostrar','muestra','ilustrar','ilustra','esquema','esquemas',
    'chart','charts','graph','graphs','plot','animation','visual','diagram',
  ];
  return keywords.some(kw => normalizedMessage.includes(kw));
}

// ✅ FIX 4: Renombrado parámetro interno para evitar shadowing con la variable `p` externa
export function extractNumericValues(message: string): Record<string, number> {
  const values: Record<string, number> = {};
  const normalize = (str: string) =>
    str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const normalizedMsg = normalize(message);

  const accelMatch = normalizedMsg.match(/(?:a|aceleracio?n)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:m\/s[²2])?/);
  if (accelMatch) values.a = parseFloat(accelMatch[1]);

  const velMatch = normalizedMsg.match(/(?:v|velocidad)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:m\/s)?/);
  if (velMatch) values.v = parseFloat(velMatch[1]);

  const timeMatch = normalizedMsg.match(/(?:t|tiempo)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:s(?:egundo)?)?/);
  if (timeMatch) values.t = parseFloat(timeMatch[1]);

  const resistMatch = normalizedMsg.match(/(?:r|resistencia)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:ohmio?s?|ω)?/i);
  if (resistMatch) values.R = parseFloat(resistMatch[1]);

  const voltMatch = normalizedMsg.match(/(?:voltaje|voltios?|v)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:v|voltios?)?/i);
  if (voltMatch) values.V = parseFloat(voltMatch[1]);

  const freqMatch = normalizedMsg.match(/(?:f|frecuencia)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:hz|hertz)?/i);
  if (freqMatch) values.f = parseFloat(freqMatch[1]);

  const heightMatch = normalizedMsg.match(/(?:h|altura|distancia)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:m)?/i);
  if (heightMatch) values.h = parseFloat(heightMatch[1]);

  const massMatch = normalizedMsg.match(/(?:m|masa)\s*(?:=|de|:)?\s*([0-9.]+)\s*(?:kg)?/i);
  if (massMatch) values.m = parseFloat(massMatch[1]);

  return values;
}

export function generateVelocityGraphSVG(params?: Record<string, number>): string {
  const p = params || {};
  const a = p.a !== undefined ? p.a : Math.random() * 6 + 1;
  const v0 = p.v0 !== undefined ? p.v0 : 0;
  const tMax = p.t !== undefined ? p.t : Math.random() * 4 + 2;
  const m = p.m !== undefined ? p.m : 2;

  const times = [0, tMax * 0.2, tMax * 0.4, tMax * 0.6, tMax * 0.8, tMax];
  const velocities = times.map(t => v0 + a * t);
  const vMax = Math.max(...velocities);
  const xScale = 370 / tMax;
  const yScale = 300 / (vMax * 1.1);

  const points = times.map((t, i) => ({ x: 80 + t * xScale, y: 380 - velocities[i] * yScale }));
  const polylinePoints = points.map(pt => `${pt.x},${pt.y}`).join(' ');

  const vFinal = v0 + a * tMax;
  const xFinal = v0 * tMax + 0.5 * a * tMax * tMax;
  const ecFinal = 0.5 * m * vFinal * vFinal;

  const yLabelValues = Array.from({ length: 7 }, (_, i) => (i * vMax * 1.1 / 6).toFixed(1));
  const yLabels = yLabelValues
    .map((val, i) => `<text x="65" y="${385 - i * 50}" text-anchor="end" font-size="12" fill="#475569">${val}</text>`)
    .join('');

  return `<svg width="700" height="500" viewBox="0 0 700 500" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#f8fafc;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#e2e8f0;stop-opacity:1" />
      </linearGradient>
      <filter id="shadow"><feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/></filter>
    </defs>
    <rect width="700" height="500" fill="url(#bgGrad)"/>
    <text x="350" y="35" text-anchor="middle" font-size="24" font-weight="bold" fill="#1e293b">MRUA: v = v₀ + at (a=${a.toFixed(1)} m/s²)</text>
    <line x1="80" y1="380" x2="430" y2="380" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="80" y1="380" x2="80" y2="50" stroke="#0f172a" stroke-width="2.5"/>
    <text x="410" y="415" font-size="14" fill="#334155" font-weight="500">t (s)</text>
    <text x="35" y="60" font-size="14" fill="#334155" font-weight="500">v (m/s)</text>
    ${Array.from({ length: 6 }, (_, i) => `<text x="${80 + i * 70}" y="405" text-anchor="middle" font-size="12" fill="#475569">${(i * tMax / 5).toFixed(1)}</text>`).join('')}
    ${yLabels}
    <polyline points="${polylinePoints}" stroke="#0ea5e9" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#shadow)"/>
    ${points.map(pt => `<circle cx="${pt.x}" cy="${pt.y}" r="4" fill="#0ea5e9"/>`).join('')}
    <rect x="480" y="60" width="200" height="320" fill="white" stroke="#cbd5e1" stroke-width="1.5" rx="8" filter="url(#shadow)"/>
    <text x="580" y="90" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">CÁLCULOS</text>
    <text x="490" y="125" font-size="12" fill="#334155" font-weight="500">Parámetros:</text>
    <text x="495" y="143" font-size="11" fill="#64748b" font-family="monospace">a = ${a.toFixed(1)} m/s²</text>
    <text x="495" y="158" font-size="11" fill="#64748b" font-family="monospace">v₀ = ${v0.toFixed(1)} m/s</text>
    <text x="495" y="173" font-size="11" fill="#64748b" font-family="monospace">t = ${tMax.toFixed(1)} s</text>
    <text x="495" y="188" font-size="11" fill="#64748b" font-family="monospace">m = ${m.toFixed(1)} kg</text>
    <line x1="490" y1="195" x2="670" y2="195" stroke="#e2e8f0" stroke-width="1"/>
    <text x="490" y="216" font-size="12" fill="#334155" font-weight="500">Resultados:</text>
    <text x="495" y="235" font-size="10" fill="#64748b" font-family="monospace">v = v₀ + at</text>
    <text x="495" y="250" font-size="10" fill="#0ea5e9" font-weight="bold" font-family="monospace">v = ${vFinal.toFixed(2)} m/s</text>
    <text x="495" y="272" font-size="10" fill="#64748b" font-family="monospace">x = v₀t + ½at²</text>
    <text x="495" y="287" font-size="10" fill="#0ea5e9" font-weight="bold" font-family="monospace">x = ${xFinal.toFixed(2)} m</text>
    <text x="495" y="309" font-size="10" fill="#64748b" font-family="monospace">E_c = ½mv²</text>
    <text x="495" y="324" font-size="10" fill="#10b981" font-weight="bold" font-family="monospace">E_c = ${ecFinal.toFixed(2)} J</text>
  </svg>`;
}

export function generateEnergyGraphSVG(params?: Record<string, number>): string {
  const p = params || {};
  const h = p.h !== undefined ? p.h : 10;
  const m = p.m !== undefined ? p.m : 1;
  const g = 10;
  const eTotal = m * g * h;

  return `<svg width="700" height="500" viewBox="0 0 700 500" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="energyBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#f0f9ff;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#dbeafe;stop-opacity:1" />
      </linearGradient>
      <filter id="shadow"><feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/></filter>
    </defs>
    <rect width="700" height="500" fill="url(#energyBg)"/>
    <text x="350" y="35" text-anchor="middle" font-size="24" font-weight="bold" fill="#1e293b">Energía: Caída Libre (m=${m} kg, h=${h} m)</text>
    <line x1="80" y1="380" x2="430" y2="380" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="80" y1="380" x2="80" y2="50" stroke="#0f172a" stroke-width="2.5"/>
    <polyline points="80,80 150,155 220,230 290,305 360,380 430,380" stroke="#ef4444" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#shadow)"/>
    <polyline points="80,380 150,305 220,230 290,155 360,80 430,80" stroke="#0ea5e9" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#shadow)"/>
    <line x1="80" y1="230" x2="430" y2="230" stroke="#10b981" stroke-width="2.5" stroke-dasharray="8,4" filter="url(#shadow)"/>
    <rect x="480" y="60" width="200" height="290" fill="white" stroke="#cbd5e1" stroke-width="1.5" rx="8" filter="url(#shadow)"/>
    <text x="580" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">CÁLCULOS</text>
    <text x="490" y="120" font-size="11" fill="#334155" font-weight="600">Energía Total:</text>
    <text x="495" y="138" font-size="10" fill="#10b981" font-weight="bold">E_total = ${eTotal.toFixed(0)} J</text>
    <text x="490" y="165" font-size="11" fill="#ef4444" font-weight="600">En h = ${h}m:</text>
    <text x="495" y="183" font-size="10" fill="#ef4444" font-weight="bold">E_p = ${eTotal.toFixed(0)} J</text>
    <text x="495" y="200" font-size="10" fill="#0ea5e9">E_c = 0 J (v=0)</text>
    <text x="490" y="225" font-size="11" fill="#334155" font-weight="600">En h = ${(h / 2).toFixed(0)}m:</text>
    <text x="495" y="243" font-size="10" fill="#ef4444" font-weight="500">E_p = ${(eTotal / 2).toFixed(0)} J</text>
    <text x="495" y="260" font-size="10" fill="#0ea5e9" font-weight="bold">E_c = ${(eTotal / 2).toFixed(0)} J ✓</text>
  </svg>`;
}

export function generateOhmLawDiagramSVG(params?: Record<string, number>): string {
  const p = params || {};
  const V = p.V !== undefined ? p.V : 12;
  const R = p.R !== undefined ? p.R : 4;
  const I = V / R;

  return `<svg width="700" height="500" viewBox="0 0 700 500" xmlns="http://www.w3.org/2000/svg">
    <defs><filter id="shadow"><feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/></filter></defs>
    <text x="350" y="35" text-anchor="middle" font-size="24" font-weight="bold" fill="#1e293b">Ley de Ohm: V = I × R</text>
    <polygon points="350,100 250,300 450,300" fill="white" stroke="#6366f1" stroke-width="3" filter="url(#shadow)"/>
    <line x1="270" y1="270" x2="430" y2="270" stroke="#6366f1" stroke-width="2"/>
    <circle cx="350" cy="140" r="25" fill="#ef4444" filter="url(#shadow)"/>
    <text x="350" y="150" text-anchor="middle" font-size="18" font-weight="bold" fill="white">V</text>
    <circle cx="285" cy="285" r="25" fill="#0ea5e9" filter="url(#shadow)"/>
    <text x="285" y="295" text-anchor="middle" font-size="18" font-weight="bold" fill="white">I</text>
    <circle cx="415" cy="285" r="25" fill="#10b981" filter="url(#shadow)"/>
    <text x="415" y="295" text-anchor="middle" font-size="18" font-weight="bold" fill="white">R</text>
    <rect x="50" y="375" width="180" height="105" fill="white" stroke="#ef4444" stroke-width="2" rx="6" filter="url(#shadow)"/>
    <text x="140" y="395" text-anchor="middle" font-size="12" font-weight="bold" fill="#ef4444">EJEMPLO</text>
    <text x="60" y="420" font-size="10" fill="#334155">V = ${V} V</text>
    <text x="60" y="437" font-size="10" fill="#334155">R = ${R} Ω</text>
    <text x="60" y="460" font-size="11" fill="#0ea5e9" font-weight="bold">I = ${I.toFixed(2)} A</text>
    <rect x="260" y="375" width="180" height="105" fill="white" stroke="#0ea5e9" stroke-width="2" rx="6" filter="url(#shadow)"/>
    <text x="350" y="395" text-anchor="middle" font-size="12" font-weight="bold" fill="#0ea5e9">CÁLCULO</text>
    <text x="270" y="420" font-size="10" fill="#475569">I = V ÷ R</text>
    <text x="270" y="437" font-size="10" fill="#475569">I = ${V} ÷ ${R}</text>
    <text x="270" y="460" font-size="11" fill="#0ea5e9" font-weight="bold">I = ${I.toFixed(2)} A ✓</text>
    <rect x="470" y="375" width="180" height="105" fill="white" stroke="#10b981" stroke-width="2" rx="6" filter="url(#shadow)"/>
    <text x="560" y="395" text-anchor="middle" font-size="12" font-weight="bold" fill="#10b981">POTENCIA</text>
    <text x="480" y="420" font-size="10" fill="#475569">P = V × I</text>
    <text x="480" y="437" font-size="10" fill="#475569">P = ${V} × ${I.toFixed(2)}</text>
    <text x="480" y="460" font-size="11" fill="#10b981" font-weight="bold">P = ${(V * I).toFixed(2)} W</text>
  </svg>`;
}

export function generateWaveVisualizationSVG(params?: Record<string, number>): string {
  const p = params || {};
  const f = p.f !== undefined ? p.f : 1;
  const v = p.v !== undefined ? p.v : 340;
  const lambda = v / f;
  const T = 1 / f;

  return `<svg width="700" height="500" viewBox="0 0 700 500" xmlns="http://www.w3.org/2000/svg">
    <defs><filter id="shadow"><feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/></filter></defs>
    <text x="350" y="35" text-anchor="middle" font-size="24" font-weight="bold" fill="#1e293b">Onda: f=${f} Hz, λ=${lambda.toFixed(1)} m</text>
    <line x1="80" y1="130" x2="450" y2="130" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M 80,130 Q 110,80 140,130 T 200,130 T 260,130 T 320,130 T 380,130 T 450,130" stroke="#a78bfa" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#shadow)"/>
    <line x1="70" y1="80" x2="70" y2="130" stroke="#c084fc" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="50" y="105" font-size="10" fill="#7c3aed" font-weight="600">A</text>
    <rect x="480" y="60" width="200" height="350" fill="white" stroke="#cbd5e1" stroke-width="1.5" rx="8" filter="url(#shadow)"/>
    <text x="580" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">PARÁMETROS</text>
    <text x="490" y="125" font-size="11" fill="#334155" font-weight="600">Frecuencia:</text>
    <text x="495" y="142" font-size="10" fill="#a78bfa" font-weight="bold">f = ${f} Hz</text>
    <text x="490" y="165" font-size="11" fill="#334155" font-weight="600">Longitud de onda:</text>
    <text x="495" y="182" font-size="10" fill="#a78bfa" font-weight="bold">λ = ${lambda.toFixed(1)} m</text>
    <text x="490" y="205" font-size="11" fill="#334155" font-weight="600">Período:</text>
    <text x="495" y="222" font-size="10" fill="#a78bfa" font-weight="bold">T = ${T.toFixed(2)} s</text>
    <text x="490" y="245" font-size="11" fill="#334155" font-weight="600">Velocidad:</text>
    <text x="495" y="262" font-size="10" fill="#a78bfa" font-weight="bold">v = ${v} m/s</text>
    <line x1="490" y1="270" x2="670" y2="270" stroke="#e2e8f0" stroke-width="1"/>
    <text x="490" y="290" font-size="11" fill="#334155" font-weight="600">RELACIÓN:</text>
    <text x="495" y="310" font-size="11" fill="#a78bfa" font-weight="bold" font-family="monospace">v = λ × f</text>
    <text x="495" y="330" font-size="10" fill="#475569">${v} = ${lambda.toFixed(1)} × ${f}</text>
    <text x="495" y="350" font-size="10" fill="#10b981" font-weight="bold">${v} = ${(lambda * f).toFixed(1)} ✓</text>
    <text x="495" y="375" font-size="10" fill="#334155" font-weight="600">ECUACIÓN:</text>
    <text x="495" y="395" font-size="9" fill="#475569" font-family="monospace">y = A·sen(2πft - 2πx/λ)</text>
  </svg>`;
}

export function getVisualizationForTopic(topic: string, userMessage: string = ''): string | null {
  const lowerTopic = topic.toLowerCase();
  const params = extractNumericValues(userMessage);

  if (lowerTopic.includes('mechanic') || lowerTopic.includes('movimiento') || lowerTopic.includes('velocidad')) {
    return generateVelocityGraphSVG(params);
  }
  if (lowerTopic.includes('energy') || lowerTopic.includes('energía') || lowerTopic.includes('cinética') || lowerTopic.includes('potencial')) {
    return generateEnergyGraphSVG(params);
  }
  if (lowerTopic.includes('electric') || lowerTopic.includes('ohm') || lowerTopic.includes('corriente') || lowerTopic.includes('voltaje')) {
    return generateOhmLawDiagramSVG(params);
  }
  if (lowerTopic.includes('wave') || lowerTopic.includes('onda') || lowerTopic.includes('frecuencia') || lowerTopic.includes('amplitud')) {
    return generateWaveVisualizationSVG(params);
  }

  return null;
}