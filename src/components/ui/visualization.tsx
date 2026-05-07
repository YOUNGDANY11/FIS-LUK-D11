'use client';

import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface ChartData {
  type: 'line' | 'bar' | 'pie' | 'scatter';
  data: any[];
  dataKey?: string;
  xAxisKey?: string;
  colors?: string[];
  title?: string;
}

interface VisualizationProps {
  svgCode?: string;
  chartData?: ChartData | string | null;
  title?: string;
}

export default function Visualization({ svgCode, chartData, title }: VisualizationProps) {
  // Permitir que chartData sea string JSON
  let parsedChartData: ChartData | null = null;
  if (chartData) {
    if (typeof chartData === 'string') {
      try {
        parsedChartData = JSON.parse(chartData);
      } catch {
        parsedChartData = null;
      }
    } else {
      parsedChartData = chartData;
    }
  }

  const renderChart = () => {
    if (!parsedChartData) return null;

    const { type, data, dataKey = 'value', xAxisKey = 'name', colors = ['#0ea5e9', '#10b981', '#f59e0b'], title: chartTitle, yLabel } = parsedChartData;

    const commonProps = {
      data,
      margin: { top: 20, right: 30, left: 60, bottom: 60 },
    };

    switch (type) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey={xAxisKey} 
                label={{ value: xAxisKey, position: 'insideBottomRight', offset: -10 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                label={{ value: yLabel || 'Valor', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '8px' }}
                formatter={(value) => [typeof value === 'number' ? value.toFixed(2) : value, dataKey]}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey={dataKey} 
                stroke={colors[0]} 
                dot={{ fill: colors[0], r: 5 }}
                activeDot={{ r: 7 }}
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey={xAxisKey}
                label={{ value: xAxisKey, position: 'insideBottomRight', offset: -10 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                label={{ value: yLabel || 'Valor', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey={dataKey} fill={colors[0]} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={data}
                dataKey={dataKey}
                nameKey={xAxisKey}
                cx="50%"
                cy="50%"
                outerRadius={120}
                label={({ name, value }) => `${name}: ${typeof value === 'number' ? value.toFixed(2) : value}`}
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => typeof value === 'number' ? value.toFixed(2) : value} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-lg p-6 my-4 border-2 border-blue-300 dark:border-blue-600 shadow-lg">
      {(title || parsedChartData?.title) && (
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 text-center">
          {title || parsedChartData?.title}
        </h3>
      )}
      {parsedChartData ? (
        <div className="flex justify-center bg-white dark:bg-slate-800 rounded-lg p-4">
          {renderChart()}
        </div>
      ) : svgCode ? (
        <div className="flex justify-center overflow-x-auto bg-white dark:bg-slate-800 rounded-lg p-4">
          <div
            dangerouslySetInnerHTML={{ __html: svgCode }}
            className="inline-block"
          />
        </div>
      ) : null}
      <p className="text-sm text-blue-600 dark:text-blue-400 mt-4 text-center font-medium">
        ✨ Visualización educativa generada por FIS-LUK-D11
      </p>
    </div>
  );
}
