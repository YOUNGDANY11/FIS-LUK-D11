import React from 'react';

interface VisualizationProps {
  svgCode: string;
  title?: string;
}

export default function Visualization({ svgCode, title }: VisualizationProps) {
  if (!svgCode) {
    return null;
  }

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-lg p-6 my-4 border-2 border-blue-300 dark:border-blue-600 shadow-lg">
      {title && (
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 text-center">
          {title}
        </h3>
      )}
      <div className="flex justify-center overflow-x-auto bg-white dark:bg-slate-800 rounded-lg p-4">
        <div
          dangerouslySetInnerHTML={{ __html: svgCode }}
          className="inline-block"
        />
      </div>
      <p className="text-sm text-blue-600 dark:text-blue-400 mt-4 text-center font-medium">
        ✨ Visualización educativa generada por PhysicsAI
      </p>
    </div>
  );
}
