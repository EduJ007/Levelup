
import React from 'react';

export const Card: React.FC<{ children: React.ReactNode, className?: string, title?: string }> = ({ children, className = "", title }) => (
  <div className={`relative bg-slate-900/40 border border-blue-500/30 backdrop-blur-md rounded-sm p-6 overflow-hidden ${className}`}>
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600 opacity-50"></div>
    {title && (
      <div className="flex items-center gap-2 mb-4 border-b border-blue-500/20 pb-2">
        <div className="w-1.5 h-6 bg-blue-500"></div>
        <h2 className="system-font text-xl font-bold tracking-widest text-blue-400 uppercase italic">{title}</h2>
      </div>
    )}
    {children}
  </div>
);

export const ProgressBar: React.FC<{ value: number, max: number, color: string, label: string }> = ({ value, max, color, label }) => {
  const percentage = Math.min((value / max) * 100, 100);
  return (
    <div className="mb-4">
      <div className="flex justify-between system-font text-sm font-bold mb-1 tracking-tighter uppercase italic">
        <span className="text-slate-400">{label}</span>
        <span className="text-blue-300">{value} / {max}</span>
      </div>
      <div className="w-full h-3 bg-slate-800 rounded-full border border-slate-700/50 overflow-hidden relative">
        <div 
          className={`h-full ${color} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};
