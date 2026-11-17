import React from 'react';
import { X, Printer, Sprout, ShieldCheck, Download } from 'lucide-react';
import { PredictionResult } from '../../types';

interface PrintReportModalProps {
  result: PredictionResult;
  onClose: () => void;
}

export const PrintReportModal: React.FC<PrintReportModalProps> = ({ result, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  const cond = result.condition_details;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 sm:p-10 space-y-6">
        {/* Action Header (hidden on print) */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 no-print">
          <div className="flex items-center space-x-2 text-forest-800 font-bold text-sm">
            <Sprout className="w-5 h-5 text-forest-600" />
            <span>AgroLeaf AI — Diagnostic Field Summary</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-semibold text-xs flex items-center space-x-2 shadow-sm transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="space-y-6 text-gray-900 card-print">
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-forest-800 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold text-forest-900 tracking-tight">
                AgroLeaf AI Diagnostic Field Report
              </h1>
              <p className="text-xs text-gray-500 font-medium">
                Deep Learning Foliar Pathology & Crop Management Assessment
              </p>
            </div>
            <div className="text-right text-xs font-mono text-gray-500">
              <p>Report ID: {result.id}</p>
              <p>Date: {new Date(result.timestamp).toLocaleDateString()} {new Date(result.timestamp).toLocaleTimeString()}</p>
            </div>
          </div>

          {/* Primary Assessment Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-200">
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Crop Type</span>
              <p className="font-extrabold text-base text-gray-900">{result.predicted_crop}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Identified Condition</span>
              <p className="font-extrabold text-base text-forest-900">{result.predicted_condition}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Diagnostic Status</span>
              <p className="font-extrabold text-base text-gray-900">
                {result.is_uncertain ? 'Inconclusive / Photo Clarity Advisory' : (result.is_healthy ? 'Healthy Foliage' : 'Identified')}
              </p>
            </div>
          </div>

          {/* Scientific Taxon & Severity */}
          {cond && (
            <div className="grid grid-cols-2 gap-4 text-xs">
              <p><strong>Scientific Taxon:</strong> <em>{cond.scientific_name}</em></p>
              <p><strong>Pathogen Category:</strong> {cond.category} (Severity: {cond.severity})</p>
            </div>
          )}

          {/* Uncertainty notice if present */}
          {result.is_uncertain && (
            <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-900">
              <strong>Uncertainty Notice:</strong> {result.uncertainty_notice}
            </div>
          )}

          {/* Clinical Symptoms */}
          {cond && (
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-1">
                Visible Symptoms
              </h3>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-700">
                {cond.symptoms.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Cultural & Biological Control */}
          {cond && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider">Cultural Control</h4>
                <ul className="list-disc list-inside space-y-0.5 text-gray-700">
                  {cond.cultural_management.slice(0, 3).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider">Biological Control</h4>
                <ul className="list-disc list-inside space-y-0.5 text-gray-700">
                  {cond.biological_control.slice(0, 2).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Fertilizer Applicability */}
          {cond && (
            <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-gray-800 space-y-1">
              <span className="font-bold text-emerald-950 uppercase tracking-wider">Fertilizer Applicability</span>
              <p>{cond.fertilizer_applicability}</p>
            </div>
          )}

          {/* Alternative Candidates */}
          {result.alternatives && result.alternatives.length > 1 && (
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Differential Diagnosis Candidates
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                {result.alternatives.slice(0, 3).map((alt, idx) => (
                  <span key={idx} className="bg-gray-100 px-2 py-1 rounded text-gray-700 font-medium">
                    {alt.condition_name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Verification Signature & Disclaimers */}
          <div className="pt-6 border-t border-gray-200 text-[10px] text-gray-500 space-y-2">
            <p>
              * Generated by AgroLeaf AI MobileNetV2 Neural Network. Tested on PlantVillage benchmark (92.35% held-out test accuracy).
              This report is an agronomic advisory aid and does not constitute a certified regulatory chemical recommendation.
            </p>
            <div className="flex justify-between items-end pt-6">
              <div>
                <p className="font-bold text-gray-800">Scout / Agronomist Signature: _______________________</p>
              </div>
              <div>
                <p className="font-bold text-gray-800">Date Verified: _______________________</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
