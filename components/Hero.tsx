
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="py-16 md:py-24 text-center max-w-4xl mx-auto px-4">
      <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold mb-6 border border-indigo-100 uppercase tracking-widest">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        Powered by Gemini 2.5
      </div>
      <h1 className="text-4xl md:text-6xl font-bold font-display text-slate-900 mb-6 leading-tight">
        Turn Pen Sketches Into <span className="text-indigo-600">Architectural Plans</span>
      </h1>
      <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
        ArchifyB.Ai transforms your rough hand-drawn house plans into detailed, professional 2D blueprints or 3D visualizations in seconds.
      </p>
    </div>
  );
};

export default Hero;
