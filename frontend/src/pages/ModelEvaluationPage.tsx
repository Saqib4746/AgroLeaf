import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  ShieldCheck, 
  Activity,
  Layers,
  HelpCircle,
  Database
} from 'lucide-react';

export const ModelEvaluationPage: React.FC = () => {
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    fetch('/evaluation/evaluation_report.json')
      .then((res) => res.json())
      .then((data) => setReport(data))
      .catch((err) => console.warn('Could not load evaluation report:', err));
  }, []);

  const perClassRows = report
    ? Object.entries(report)
        .filter(([k]) => !['accuracy', 'macro avg', 'weighted avg'].includes(k))
        .map(([k, v]: [string, any]) => ({
          name: k,
          precision: (v.precision * 100).toFixed(1),
          recall: (v.recall * 100).toFixed(1),
          f1: (v['f1-score'] * 100).toFixed(1),
          support: v.support,
        }))
    : [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Title */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-forest-700 font-bold text-xs uppercase tracking-wider">
          <BarChart3 className="w-4 h-4" />
          <span>Transparent Model Validation</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Model Evaluation & Performance Metrics
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">
          Comprehensive empirical evaluation conducted on 3,007 held-out test images from the PlantVillage dataset using the verified MobileNetV2 checkpoint trained in Google Colab.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-forest-100 shadow-soft space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
            Test Accuracy
          </span>
          <p className="text-3xl font-extrabold text-forest-800 font-mono">92.35%</p>
          <span className="text-[10px] text-emerald-600 font-semibold flex items-center space-x-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>2,777 / 3,007 correct</span>
          </span>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-forest-100 shadow-soft space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
            Macro F1-Score
          </span>
          <p className="text-3xl font-extrabold text-forest-800 font-mono">89.86%</p>
          <span className="text-[10px] text-gray-400 font-medium">Unweighted class avg</span>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-forest-100 shadow-soft space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
            Macro Precision
          </span>
          <p className="text-3xl font-extrabold text-forest-800 font-mono">90.48%</p>
          <span className="text-[10px] text-gray-400 font-medium">Minimal false positives</span>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-forest-100 shadow-soft space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
            Macro Recall
          </span>
          <p className="text-3xl font-extrabold text-forest-800 font-mono">89.99%</p>
          <span className="text-[10px] text-gray-400 font-medium">Consistent detection rate</span>
        </div>
      </div>

      {/* Genuine Evaluation Artifacts */}
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold text-gray-900 flex items-center space-x-2">
          <Activity className="w-5 h-5 text-forest-700" />
          <span>Training History Curves & Confusion Matrix</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Training curves */}
          <div className="bg-white rounded-3xl p-6 border border-forest-100 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-gray-900">Training & Validation Accuracy/Loss</h3>
              <span className="text-[10px] font-mono font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                Colab Run Artifact
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Generated during two-stage transfer learning (head training followed by top 30 backbone layer fine-tuning with Adam lr=1e-4).
            </p>
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-inner bg-gray-50">
              <img
                src="/evaluation/training_graphs.png"
                alt="Training history graphs"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Confusion matrix */}
          <div className="bg-white rounded-3xl p-6 border border-forest-100 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-gray-900">Multi-Class Confusion Matrix (17 Classes)</h3>
              <span className="text-[10px] font-mono font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                3,007 Test Predictions
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Diagonal dominance confirms reliable separation across Corn, Potato, and Tomato leaf conditions.
            </p>
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-inner bg-gray-50">
              <img
                src="/evaluation/confusion_matrix.png"
                alt="Confusion matrix plot"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Per-Class Metrics Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-extrabold text-gray-900">Per-Class Performance Breakdown</h3>
            <p className="text-xs text-gray-500 font-medium">
              Precision, Recall, and F1-Scores across all 17 supported categories
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-forest-800 bg-forest-50 px-2.5 py-1 rounded-lg border border-forest-200">
            N = 3,007
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-400 uppercase tracking-wider font-extrabold">
                <th className="py-3 px-3">Condition / Class</th>
                <th className="py-3 px-3 text-right">Precision</th>
                <th className="py-3 px-3 text-right">Recall</th>
                <th className="py-3 px-3 text-right">F1-Score</th>
                <th className="py-3 px-3 text-right">Support</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {perClassRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-forest-50/40 transition">
                  <td className="py-2.5 px-3 font-semibold text-gray-900 font-mono text-[11px]">
                    {row.name}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-gray-700">{row.precision}%</td>
                  <td className="py-2.5 px-3 text-right font-mono text-gray-700">{row.recall}%</td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-forest-800">{row.f1}%</td>
                  <td className="py-2.5 px-3 text-right font-mono text-gray-400">{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Honest Discussion of Errors & Real-World Limitations */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-8 space-y-4 text-amber-950">
        <h3 className="text-base font-bold text-amber-900 flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5 text-amber-700" />
          <span>Real-World Performance Limitations & Out-of-Distribution Rejection</span>
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-amber-900">
          The PlantVillage dataset was recorded under controlled lighting against uniform gray backgrounds. When deploying to field conditions with varying smartphone cameras, dirt, shadows, and natural backgrounds (as benchmarked in PlantDoc), classification confidence can degrade.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
          <div className="bg-white/80 p-4 rounded-2xl border border-amber-200 space-y-1">
            <span className="font-bold text-amber-900 block">Early Blight vs. Target Spot</span>
            <p className="text-amber-800 leading-relaxed">
              Tomato Early Blight and Target Spot both present circular necrotic lesions with concentric rings. The model's Early Blight recall (63.3%) reflects cross-predictions with Target Spot. The UI presents alternative predictions so agronomists are alerted to both possibilities.
            </p>
          </div>
          <div className="bg-white/80 p-4 rounded-2xl border border-amber-200 space-y-1">
            <span className="font-bold text-amber-900 block">Out-of-Distribution Handling</span>
            <p className="text-amber-800 leading-relaxed">
              Photographs of non-plant subjects or unsupported crops produce low maximum softmax scores (&lt;60%) or high Shannon entropy (&gt;2.1). In these scenarios, the system returns an uncertainty advisory rather than asserting a false diagnosis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
