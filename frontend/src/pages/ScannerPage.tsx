import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  ScanLine, 
  RotateCcw, 
  Sparkles, 
  AlertCircle, 
  Settings2,
  CheckCircle, 
  HelpCircle, 
  ShieldCheck, 
  FlaskConical,
  Filter,
  BarChart3,
  BookOpen
} from 'lucide-react';
import { LeafDropzone } from '../components/scanner/LeafDropzone';
import { InferenceProgress } from '../components/scanner/InferenceProgress';
import { ResultOverview } from '../components/results/ResultOverview';
import { UncertaintyBanner } from '../components/common/UncertaintyBanner';
import { AlternativesChart } from '../components/results/AlternativesChart';
import { ManagementTabs } from '../components/results/ManagementTabs';
import { PrintReportModal } from '../components/results/PrintReportModal';
import { runPrediction, preloadModel } from '../services/modelInference';
import { saveScanToHistory } from '../services/historyStorage';
import { PredictionResult } from '../types';

interface ScannerPageProps {
  useBackendApi: boolean;
  setUseBackendApi: (val: boolean) => void;
}

export const ScannerPage: React.FC<ScannerPageProps> = ({
  useBackendApi,
  setUseBackendApi,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState<string>('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [cropFilter, setCropFilter] = useState<string>('All');
  const [isSaved, setIsSaved] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Warm up model in background when page loads
  useEffect(() => {
    preloadModel().catch((e) => console.warn('Background model preload notice:', e));
  }, []);

  const handleImageSelect = (dataUrl: string) => {
    setSelectedImage(dataUrl);
    setResult(null);
    setIsSaved(false);
    setError(null);
    executeAnalysis(dataUrl, cropFilter, useBackendApi);
  };

  const executeAnalysis = async (
    imgDataUrl: string,
    filter: string = cropFilter,
    useApi: boolean = useBackendApi
  ) => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const pred = await runPrediction(
        imgDataUrl,
        useApi,
        filter,
        (step) => {
          setCurrentStep(step);
        }
      );

      setResult(pred);
      saveScanToHistory(pred);
      setIsSaved(true);

      // If healthy leaf with high confidence, celebrate
      if (pred.is_healthy && pred.confidence_percentage > 85) {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#22c55e', '#16a34a', '#86efac', '#eab308'],
        });
      }
    } catch (err: any) {
      console.error('Inference error:', err);
      setError(err.message || 'Failed to complete leaf analysis.');
    } finally {
      setIsAnalyzing(false);
      setCurrentStep('');
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setResult(null);
    setIsSaved(false);
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-forest-700 font-bold text-xs uppercase tracking-wider mb-1">
            <ScanLine className="w-4 h-4" />
            <span>AI Leaf Health Scanner</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Check Plant Leaf Health
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Real MobileNetV2 neural diagnosis for 17 plant diseases across Corn, Potato, and Tomato.
          </p>
        </div>

        {/* Engine Toggle */}
        <div className="flex items-center space-x-2 bg-white rounded-2xl p-1.5 border border-gray-200 shadow-sm self-start sm:self-auto text-xs">
          <span className="text-gray-500 font-medium pl-2">Engine:</span>
          <button
            type="button"
            onClick={() => {
              setUseBackendApi(false);
              if (selectedImage && !isAnalyzing) executeAnalysis(selectedImage, cropFilter, false);
            }}
            className={`px-3 py-1 rounded-xl font-bold transition ${
              !useBackendApi
                ? 'bg-forest-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Browser WASM
          </button>
          <button
            type="button"
            onClick={() => {
              setUseBackendApi(true);
              if (selectedImage && !isAnalyzing) executeAnalysis(selectedImage, cropFilter, true);
            }}
            className={`px-3 py-1 rounded-xl font-bold transition ${
              useBackendApi
                ? 'bg-forest-700 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Python API
          </button>
        </div>
      </div>

      {/* Crop Context Selector */}
      <div className="bg-white p-4 rounded-2xl border border-forest-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-forest-700 shrink-0" />
          <div>
            <span className="text-xs font-bold text-gray-800">Target Crop:</span>
            <span className="text-[11px] text-gray-500 block sm:inline sm:ml-2">
              Select your plant type to calibrate diagnosis and prevent Potato/Tomato cross-confusion
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'All', label: '🌱 All Crops (Auto-Detect)' },
            { id: 'Potato', label: '🥔 Potato' },
            { id: 'Tomato', label: '🍅 Tomato' },
            { id: 'Corn', label: '🌽 Corn (Maize)' },
          ].map((crop) => (
            <button
              key={crop.id}
              type="button"
              onClick={() => {
                setCropFilter(crop.id);
                if (selectedImage && !isAnalyzing) {
                  executeAnalysis(selectedImage, crop.id, useBackendApi);
                }
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                cropFilter === crop.id
                  ? 'bg-forest-800 text-white shadow-sm ring-2 ring-forest-500/40'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {crop.label}
            </button>
          ))}
        </div>
      </div>

      {/* ERROR ALERT */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-800 text-xs sm:text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-2 flex-1">
            <p className="font-bold">Analysis Could Not Complete</p>
            <p className="font-mono text-xs bg-red-100/70 p-2 rounded-lg border border-red-200 break-all">
              {error}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  const nextEngine = !useBackendApi;
                  setUseBackendApi(nextEngine);
                  if (selectedImage) executeAnalysis(selectedImage, cropFilter, nextEngine);
                }}
                className="px-4 py-2 rounded-xl bg-forest-800 text-white font-bold text-xs hover:bg-forest-900 transition shadow-xs"
              >
                Switch to {useBackendApi ? 'Browser WASM' : 'Python API'} Engine & Retry
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-bold text-red-900 underline underline-offset-2"
              >
                Try another photograph
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STATE 1: Dropzone when no image selected */}
      {!selectedImage && !isAnalyzing && (
        <LeafDropzone onImageSelected={handleImageSelect} isLoading={isAnalyzing} />
      )}

      {/* STATE 2: Analyzing Progress */}
      {isAnalyzing && (
        <InferenceProgress currentStep={currentStep} />
      )}

      {/* STATE 3: Results View */}
      {result && !isAnalyzing && (
        <div className="space-y-8 animate-fadeIn">
          {/* Top Reset Bar */}
          <div className="flex items-center justify-between bg-forest-50/80 p-3.5 rounded-2xl border border-forest-100">
            <div className="flex items-center space-x-2 text-xs font-bold text-forest-900">
              <CheckCircle className="w-4 h-4 text-forest-700" />
              <span>Real Neural Inference Finished ({result.inference_source === 'browser_wasm' ? 'Browser WASM' : 'Python API'})</span>
            </div>

            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-white hover:bg-gray-50 text-gray-800 font-bold text-xs flex items-center space-x-1.5 border border-gray-200 shadow-sm transition"
            >
              <RotateCcw className="w-3.5 h-3.5 text-forest-700" />
              <span>Analyze Another Leaf</span>
            </button>
          </div>

          {/* Uncertainty banner if confidence is low */}
          {result.is_uncertain && (
            <UncertaintyBanner
              notice={result.uncertainty_notice}
              imageQuality={result.image_quality}
              confidenceScore={result.confidence_score}
            />
          )}

          {/* 1. Main Result Overview & Practical Steps Card */}
          <ResultOverview
            result={result}
            onSave={() => setIsSaved(true)}
            onPrint={() => setShowPrintModal(true)}
            isSaved={isSaved}
          />

          {/* 2. Top Alternative Predictions Ranking Chart */}
          {result.alternatives && result.alternatives.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-card space-y-4">
              <div className="flex items-center space-x-2 text-forest-800 font-extrabold text-base sm:text-lg border-b border-gray-100 pb-3">
                <BarChart3 className="w-5 h-5 text-forest-600" />
                <span>Alternative Class Probability Distribution</span>
              </div>
              <p className="text-xs text-gray-500">
                Shows the top neural network candidate rankings across the 17 trained disease categories.
              </p>
              <AlternativesChart alternatives={result.alternatives} />
            </div>
          )}

          {/* 3. Comprehensive Scientific Management & Care Tabs */}
          {result.condition_details && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-card space-y-4">
              <div className="flex items-center space-x-2 text-forest-800 font-extrabold text-base sm:text-lg border-b border-gray-100 pb-3">
                <BookOpen className="w-5 h-5 text-forest-600" />
                <span>Integrated Pest & Disease Management (IPM Guidance)</span>
              </div>
              <p className="text-xs text-gray-500">
                Detailed evidence-based guidance: visible symptoms, causes, field inspection, cultural sanitization, biological predators, chemical modes of action (FRAC/IRAC), and prevention protocols.
              </p>
              <ManagementTabs condition={result.condition_details} />
            </div>
          )}
        </div>
      )}

      {/* Print / PDF Modal */}
      {showPrintModal && result && (
        <PrintReportModal
          result={result}
          onClose={() => setShowPrintModal(false)}
        />
      )}
    </div>
  );
};
