import React from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  Sparkles, 
  Clock, 
  Cpu, 
  Bookmark, 
  Printer, 
  ShieldCheck, 
  Tag, 
  Leaf, 
  Scissors, 
  Droplets, 
  Info,
  Bug,
  Activity,
  Layers,
  ThermometerSnowflake
} from 'lucide-react';
import { PredictionResult } from '../../types';

interface ResultOverviewProps {
  result: PredictionResult;
  onSave?: () => void;
  onPrint?: () => void;
  isSaved?: boolean;
}

export const ResultOverview: React.FC<ResultOverviewProps> = ({
  result,
  onSave,
  onPrint,
  isSaved,
}) => {
  const isHealthy = result.is_healthy;
  const conf = result.confidence_percentage;
  const cond = result.condition_details;

  // Category Color Map
  const getCategoryBadge = (category?: string) => {
    switch (category) {
      case 'Fungal':
        return { label: 'Fungal Pathogen', color: 'bg-orange-100 text-orange-900 border-orange-300' };
      case 'Bacterial':
        return { label: 'Bacterial Infection', color: 'bg-amber-100 text-amber-900 border-amber-300' };
      case 'Viral':
        return { label: 'Viral Pathogen', color: 'bg-purple-100 text-purple-900 border-purple-300' };
      case 'Pest':
        return { label: 'Pest / Insect Infestation', color: 'bg-rose-100 text-rose-900 border-rose-300' };
      case 'Oomycete':
        return { label: 'Oomycete (Water Mold)', color: 'bg-indigo-100 text-indigo-900 border-indigo-300' };
      case 'Healthy':
      default:
        return { label: 'Healthy Foliage', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' };
    }
  };

  // Severity Color Map
  const getSeverityBadge = (severity?: string) => {
    switch (severity) {
      case 'Critical':
      case 'Critical / Emergency':
      case 'High':
        return 'bg-red-100 text-red-900 border-red-300';
      case 'Moderate to High':
      case 'Moderate':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Low':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'None':
      default:
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    }
  };

  const catBadge = getCategoryBadge(cond?.category);
  const isSolanaceaeBlight = 
    result.raw_class.includes('Early_blight') || 
    result.raw_class.includes('Late_blight');

  return (
    <div className="space-y-6">
      {/* 1. Main Primary Diagnosis Card */}
      <div className={`rounded-3xl p-6 sm:p-8 border-2 shadow-card transition-all ${
        isHealthy 
          ? 'bg-gradient-to-br from-emerald-50 via-white to-green-50 border-emerald-300' 
          : 'bg-gradient-to-br from-amber-50/70 via-white to-orange-50/50 border-amber-300'
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          {/* Photo & Diagnosis Header */}
          <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
            {result.imageUrl && (
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shadow-md border-2 border-white shrink-0 group">
                <img
                  src={result.imageUrl}
                  alt="Analyzed leaf"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}

            <div className="space-y-3 flex-1">
              {/* Badges Strip: Crop, Category, Severity */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Crop Badge */}
                <span className="bg-forest-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs flex items-center space-x-1">
                  <span>🌱 {result.predicted_crop}</span>
                </span>

                {/* Health Status */}
                <span className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center space-x-1.5 ${
                  isHealthy
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}>
                  {isHealthy ? <CheckCircle className="w-3.5 h-3.5 text-emerald-700" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />}
                  <span>{isHealthy ? 'Healthy Plant' : 'Pathogen Detected'}</span>
                </span>

                {/* Category Badge */}
                {cond?.category && (
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center space-x-1.5 ${catBadge.color}`}>
                    <Tag className="w-3.5 h-3.5 opacity-80" />
                    <span>{catBadge.label}</span>
                  </span>
                )}

                {/* Severity Badge */}
                {cond?.severity && (
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center space-x-1 ${getSeverityBadge(cond.severity)}`}>
                    <Activity className="w-3 h-3 opacity-80" />
                    <span>Severity: {cond.severity}</span>
                  </span>
                )}
              </div>

              {/* Diagnosis Title */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  {isHealthy ? `${result.predicted_crop} — Healthy Foliage` : `${result.predicted_crop} — ${result.predicted_condition}`}
                </h2>

                {/* Scientific Taxon Name */}
                {cond?.scientific_name && (
                  <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs sm:text-sm">
                    <span className="text-gray-500 font-medium">Pathogen / Scientific Taxon:</span>
                    <span className="font-serif italic font-bold text-forest-900 bg-forest-50 px-2 py-0.5 rounded-md border border-forest-200">
                      {cond.scientific_name}
                    </span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed max-w-2xl">
                {isHealthy 
                  ? 'Foliage exhibits normal chlorophyll pigmentation, clean vascular venation, and zero macroscopic signs of necrosis, chlorosis, or pest infestation.'
                  : cond?.description || 'A leaf health condition was identified by genuine MobileNetV2 neural classification.'}
              </p>

              {/* Confidence Meter Bar */}
              <div className="bg-white/80 p-3.5 rounded-2xl border border-gray-200/80 shadow-xs max-w-xl space-y-2">
                <div className="flex items-center justify-between text-xs font-extrabold text-gray-800">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-forest-700" />
                    <span>AI Model Confidence:</span>
                    <span className={`px-2 py-0.5 rounded-md text-white font-mono ${
                      conf >= 85 ? 'bg-emerald-600' : conf >= 65 ? 'bg-amber-600' : 'bg-red-600'
                    }`}>
                      {conf.toFixed(1)}%
                    </span>
                  </div>
                  <span className="text-gray-500 font-mono text-[11px]">
                    (Score: {result.confidence_score.toFixed(4)})
                  </span>
                </div>

                <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${
                      conf >= 85 ? 'bg-emerald-600' : conf >= 65 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(5, conf))}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-gray-500">
                  <span>Engine: {result.inference_source === 'browser_wasm' ? 'Browser WASM' : 'Python API'}</span>
                  <span>Latency: {result.inference_time_ms} ms</span>
                  <span>Shannon Entropy: {result.entropy.toFixed(2)}</span>
                </div>
              </div>

              {/* Solanaceae Cross-Crop Blight Advisory */}
              {isSolanaceaeBlight && (
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-start space-x-2.5 max-w-xl">
                  <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold">
                      Cross-Crop Pathogen Advisory (Solanaceae Family)
                    </p>
                    <p className="leading-relaxed">
                      <em>Alternaria solani</em> (Early Blight) and <em>Phytophthora infestans</em> (Late Blight) attack both <strong>Potato</strong> and <strong>Tomato</strong> with identical circular target lesions. If your plant is a potato crop, this diagnosis directly corresponds to Potato {cond?.condition_name || 'Blight'}. You can select the <strong>Potato</strong> button above to lock crop context.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex sm:flex-col items-center gap-2 shrink-0">
            {onSave && (
              <button
                onClick={onSave}
                className={`w-full px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition ${
                  isSaved
                    ? 'bg-forest-100 text-forest-800 border border-forest-200 cursor-default'
                    : 'bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 shadow-sm'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-forest-700 text-forest-700' : ''}`} />
                <span>{isSaved ? 'Saved to History' : 'Save Result'}</span>
              </button>
            )}

            {onPrint && (
              <button
                onClick={onPrint}
                className="w-full px-4 py-2.5 rounded-xl text-xs font-bold bg-forest-700 hover:bg-forest-800 text-white flex items-center justify-center space-x-1.5 shadow-sm transition"
              >
                <Printer className="w-4 h-4" />
                <span>Print Diagnostic Report</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Immediate Action Checklist for Growers */}
      {cond && !isHealthy && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-card space-y-5">
          <div className="flex items-center space-x-2 text-forest-800 font-extrabold text-base sm:text-lg border-b border-gray-100 pb-3">
            <Sparkles className="w-5 h-5 text-forest-600" />
            <span>Immediate Crop Care Checklist (Practical Steps)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Step 1: Immediate Sanitation */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
              <span className="text-xs font-extrabold text-amber-900 uppercase tracking-wider flex items-center space-x-1.5">
                <Scissors className="w-4 h-4 text-amber-700" />
                <span>Step 1: Sanitation & Pruning</span>
              </span>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                {cond.cultural_management[0] || 'Prune away heavily diseased foliage and dispose of it far from the field. Do not compost infected leaves.'}
              </p>
            </div>

            {/* Step 2: Irrigation Rule */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-1.5">
              <span className="text-xs font-extrabold text-blue-900 uppercase tracking-wider flex items-center space-x-1.5">
                <Droplets className="w-4 h-4 text-blue-700" />
                <span>Step 2: Water Management</span>
              </span>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                Apply irrigation at the root zone via drip or furrow. Avoid overhead sprinklers; free moisture on leaves accelerates pathogen germination.
              </p>
            </div>

            {/* Step 3: Scientific Fertilizer Guidance */}
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5 md:col-span-2">
              <span className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider flex items-center space-x-1.5">
                <Leaf className="w-4 h-4 text-forest-700" />
                <span>Step 3: Fertilizer Distinction Notice</span>
              </span>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                {cond.fertilizer_applicability}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
