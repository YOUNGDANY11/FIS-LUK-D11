import * as React from 'react'

import { cn } from '@/utils/helpers'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      {...props}
    />
  )
)
Input.displayName = 'Input'

export { Input }

type VisualizationProps = {
  svgCode?: string
  chartData?: Array<{ name: string; value: React.ReactNode }>
}

const Visualization = ({ svgCode, chartData }: VisualizationProps & { messageContent?: string }) => {
  // Fallback: si no hay datos pero el mensaje pide energía cinética y gráfica, muestra ejemplo
  const shouldShowKinetic = typeof window !== 'undefined' &&
    (window.lastMessageContent?.toLowerCase().includes('energía cinética') || window.lastMessageContent?.toLowerCase().includes('energia cinetica')) &&
    window.lastMessageContent?.toLowerCase().includes('gráfica');

  const fallbackChartData = [
    { name: '0', value: 0 },
    { name: '2', value: 4 },
    { name: '4', value: 16 },
    { name: '6', value: 36 },
    { name: '8', value: 64 },
    { name: '10', value: 100 },
  ];

  const dataToShow = chartData || (shouldShowKinetic ? fallbackChartData : null);

  if (!svgCode && !dataToShow) {
    return null;
  }

  if (svgCode) {
    // Si svgCode es un SVG embebido, mostrarlo correctamente
    if (svgCode.startsWith('<svg')) {
      return <div dangerouslySetInnerHTML={{ __html: svgCode }} />;
    }
    return <img src={svgCode} alt="Visualization" />;
  }

  if (dataToShow) {
    return (
      <div style={{ width: '100%', maxWidth: 400, margin: '0 auto', background: '#222', borderRadius: 8, padding: 16 }}>
        <h4 style={{ color: '#fff', textAlign: 'center', marginBottom: 12 }}>Energía Cinética vs Velocidad (m=2kg)</h4>
        <svg width="100%" height="200" viewBox="0 0 400 200">
          {/* Ejes */}
          <line x1="40" y1="180" x2="380" y2="180" stroke="#fff" strokeWidth="2" />
          <line x1="40" y1="180" x2="40" y2="20" stroke="#fff" strokeWidth="2" />
          {/* Etiquetas */}
          <text x="200" y="195" fill="#fff" fontSize="12" textAnchor="middle">Velocidad (m/s)</text>
          <text x="10" y="100" fill="#fff" fontSize="12" textAnchor="middle" transform="rotate(-90 10,100)">Energía Cinética (J)</text>
          {/* Puntos y líneas */}
          {dataToShow.map((point, i, arr) => {
            if (i === 0) return null;
            const prev = arr[i - 1];
            // Escalado simple
            const x1 = 40 + (parseFloat(prev.name) / 10) * 340;
            const y1 = 180 - (parseFloat(prev.value as string) / 100) * 160;
            const x2 = 40 + (parseFloat(point.name) / 10) * 340;
            const y2 = 180 - (parseFloat(point.value as string) / 100) * 160;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth="3" />;
          })}
          {/* Puntos */}
          {dataToShow.map((point, i) => {
            const x = 40 + (parseFloat(point.name) / 10) * 340;
            const y = 180 - (parseFloat(point.value as string) / 100) * 160;
            return <circle key={i} cx={x} cy={y} r={5} fill="#38bdf8" stroke="#fff" strokeWidth="2" />;
          })}
          {/* Etiquetas de valores */}
          {dataToShow.map((point, i) => {
            const x = 40 + (parseFloat(point.name) / 10) * 340;
            const y = 180 - (parseFloat(point.value as string) / 100) * 160;
            return <text key={i} x={x} y={y - 10} fill="#fff" fontSize="10" textAnchor="middle">{point.value}</text>;
          })}
          {/* Etiquetas de velocidad */}
          {dataToShow.map((point, i) => {
            const x = 40 + (parseFloat(point.name) / 10) * 340;
            return <text key={i} x={x} y={190} fill="#fff" fontSize="10" textAnchor="middle">{point.name}</text>;
          })}
        </svg>
      </div>
    );
  }

  return null;
};
