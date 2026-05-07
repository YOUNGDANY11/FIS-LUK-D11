'use client';

import { useEffect, useRef } from 'react';

interface KineticChartProps {
  mass?: number;
  maxVelocity?: number;
}

export default function KineticChart({ mass = 2, maxVelocity = 10 }: KineticChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dimensiones
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    const graphWidth = width - 2 * padding;
    const graphHeight = height - 2 * padding;

    // Limpiar canvas
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, width, height);

    // Datos
    const velocities = [0, 2, 4, 6, 8, 10];
    const energies = velocities.map(v => 0.5 * mass * v * v);
    const maxEnergy = Math.max(...energies);

    // Función para convertir datos a coordenadas pixel
    const getX = (v: number) => padding + (v / maxVelocity) * graphWidth;
    const getY = (e: number) => height - padding - (e / maxEnergy) * graphHeight;

    // Dibujar ejes
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.stroke();

    // Etiquetas de ejes
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Velocidad (m/s)', width / 2, height - 10);
    
    ctx.save();
    ctx.translate(15, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText('Energía Cinética (J)', 0, 0);
    ctx.restore();

    // Marcas y etiquetas en el eje X
    ctx.fillStyle = '#cccccc';
    ctx.font = '12px Arial';
    for (let v of velocities) {
      const x = getX(v);
      ctx.fillRect(x - 1, height - padding, 2, 8);
      ctx.textAlign = 'center';
      ctx.fillText(v.toString(), x, height - padding + 20);
    }

    // Marcas y etiquetas en el eje Y
    const ySteps = 5;
    for (let i = 0; i <= ySteps; i++) {
      const e = (maxEnergy / ySteps) * i;
      const y = getY(e);
      ctx.fillRect(padding - 8, y - 1, 8, 2);
      ctx.textAlign = 'right';
      ctx.fillText(Math.round(e).toString(), padding - 15, y + 5);
    }

    // Título
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`Energía Cinética vs Velocidad (m=${mass} kg)`, width / 2, 25);

    // Dibujar línea de datos
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(getX(velocities[0]), getY(energies[0]));
    for (let i = 1; i < velocities.length; i++) {
      ctx.lineTo(getX(velocities[i]), getY(energies[i]));
    }
    ctx.stroke();

    // Dibujar puntos
    ctx.fillStyle = '#38bdf8';
    for (let i = 0; i < velocities.length; i++) {
      const x = getX(velocities[i]);
      const y = getY(energies[i]);
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Leyenda
    ctx.fillStyle = '#60a5fa';
    ctx.fillRect(width - 250, 30, 15, 15);
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Energía Cinética', width - 230, 42);

  }, [mass, maxVelocity]);

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-lg p-6 my-4 border-2 border-blue-300 dark:border-blue-600 shadow-lg">
      <canvas
        ref={canvasRef}
        width={700}
        height={500}
        className="w-full border border-blue-200 dark:border-blue-700 rounded"
      />
      <p className="text-sm text-blue-600 dark:text-blue-400 mt-4 text-center font-medium">
        ✨ Gráfica de Energía Cinética generada por FIS-LUK-D11
      </p>
    </div>
  );
}
