/**
 * Physics calculation utilities
 */

// Mechanics
export function calculateVelocity(distance: number, time: number): number {
  return distance / time;
}

export function calculateAcceleration(velocityChange: number, time: number): number {
  return velocityChange / time;
}

export function calculateForce(mass: number, acceleration: number): number {
  return mass * acceleration;
}

export function calculateKineticEnergy(mass: number, velocity: number): number {
  return 0.5 * mass * velocity * velocity;
}

export function calculatePotentialEnergy(mass: number, gravity: number, height: number): number {
  return mass * gravity * height;
}

// Work
export function calculateWork(force: number, distance: number, angle: number = 0): number {
  return force * distance * Math.cos((angle * Math.PI) / 180);
}

// Power
export function calculatePower(work: number, time: number): number {
  return work / time;
}

// Electricity
export function calculateOhmsLaw(voltage: number, resistance: number): number {
  return voltage / resistance;
}

export function calculateElectricalPower(voltage: number, current: number): number {
  return voltage * current;
}

export function calculateResistance(voltage: number, current: number): number {
  return voltage / current;
}

// Waves
export function calculateWaveVelocity(frequency: number, wavelength: number): number {
  return frequency * wavelength;
}

export function calculateFrequency(velocity: number, wavelength: number): number {
  return velocity / wavelength;
}

export function calculateWavelength(velocity: number, frequency: number): number {
  return velocity / frequency;
}

export function calculatePeriod(frequency: number): number {
  return 1 / frequency;
}

// Gravitational calculations
export const GRAVITY = 9.8; // m/s²

export function calculateFallDistance(time: number): number {
  return 0.5 * GRAVITY * time * time;
}

export function calculateFallTime(distance: number): number {
  return Math.sqrt((2 * distance) / GRAVITY);
}

export function calculateFinalVelocity(initialVelocity: number, acceleration: number, distance: number): number {
  return Math.sqrt(initialVelocity * initialVelocity + 2 * acceleration * distance);
}

// Formatting utilities
export function formatNumber(value: number, decimals: number = 2): string {
  return value.toFixed(decimals);
}

export function formatScientificNotation(value: number, decimals: number = 2): string {
  return value.toExponential(decimals);
}

export function formatUnitValue(value: number, unit: string, decimals: number = 2): string {
  return `${formatNumber(value, decimals)} ${unit}`;
}

// XP and Level calculations
export function calculateLevelFromXP(xp: number): number {
  const baseXP = 100;
  return Math.floor(Math.sqrt(xp / baseXP));
}

export function calculateNextLevelXP(level: number): number {
  const baseXP = 100;
  return Math.ceil(Math.pow(level + 1, 2) * baseXP);
}

export function getXPForTopicCompletion(level: 'beginner' | 'intermediate' | 'advanced'): number {
  const xpMap = {
    beginner: 50,
    intermediate: 100,
    advanced: 200,
  };
  return xpMap[level];
}

// Topic data
export const PHYSICS_TOPICS = {
  mechanics: {
    name: 'Mecánica',
    icon: '⚙️',
    concepts: ['Movimiento', 'Velocidad', 'Aceleración', 'Fuerzas', 'Leyes de Newton'],
  },
  energy: {
    name: 'Energía',
    icon: '⚡',
    concepts: ['Energía Cinética', 'Energía Potencial', 'Trabajo', 'Conservación de Energía'],
  },
  electricity: {
    name: 'Electricidad',
    icon: '🔌',
    concepts: ['Voltaje', 'Corriente', 'Resistencia', 'Ley de Ohm', 'Potencia Eléctrica'],
  },
  waves: {
    name: 'Ondas',
    icon: '〰️',
    concepts: ['Frecuencia', 'Amplitud', 'Longitud de Onda', 'Sonido', 'Luz'],
  },
};

// Random utilities
export function getRandomTopic(): keyof typeof PHYSICS_TOPICS {
  const topics = Object.keys(PHYSICS_TOPICS) as Array<keyof typeof PHYSICS_TOPICS>;
  return topics[Math.floor(Math.random() * topics.length)];
}

export function getRandomConcept(topic: keyof typeof PHYSICS_TOPICS): string {
  const concepts = PHYSICS_TOPICS[topic].concepts;
  return concepts[Math.floor(Math.random() * concepts.length)];
}
