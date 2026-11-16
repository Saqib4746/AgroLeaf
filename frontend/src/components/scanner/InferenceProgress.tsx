import React from 'react';
import { Cpu, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

interface InferenceProgressProps {
  currentStep: string;
}

export const InferenceProgress: React.FC<InferenceProgressProps> = ({ currentStep }) => {
  const steps = [
    'Quality & Vegetation Validation',
    'Preprocessing [224x224 RGB]',
    'MobileNetV2 Neural Forward Pass',
    'Diagnostic & Care Synthesis',
  ];

  return (
    <div className="bg-white rounded-3xl p-8 border border-forest-100 shadow-card text-center space-y-6 max-w-xl mx-auto my-8">
      <div className="relative w-20 h-20 mx-auto">
        <div className="absolute inset-0 rounded-full bg-forest-100 animate-ping opacity-75" />
        <div className="relative w-20 h-20 rounded-full bg-forest-700 flex items-center justify-center text-white shadow-lg shadow-forest-700/30">
          <Cpu className="w-10 h-10 text-emerald-300 animate-pulse" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-extrabold text-gray-900 flex items-center justify-center space-x-2">
          <span>Analyzing Leaf Foliage</span>
          <Sparkles className="w-5 h-5 text-amber-500 animate-spin" />
        </h3>
        <p className="text-sm font-medium text-forest-700 font-mono">
          {currentStep || 'Running neural inference...'}
        </p>
      </div>

      {/* Progress Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
        {steps.map((s, idx) => {
          const isDone = true; // Visual state
          return (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-forest-50/80 border border-forest-100 text-left space-y-1"
            >
              <div className="flex items-center space-x-1.5 text-[11px] font-bold text-forest-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />
                <span>Step {idx + 1}</span>
              </div>
              <p className="text-[10px] text-gray-600 leading-tight font-medium">{s}</p>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
        <Loader2 className="w-4 h-4 animate-spin text-forest-600" />
        <span>Executing in-browser WebAssembly with SIMD acceleration</span>
      </div>
    </div>
  );
};
