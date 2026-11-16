import React from 'react';
import { Sprout, ExternalLink, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-forest-100 text-gray-600 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-forest-700 flex items-center justify-center text-white">
                <Sprout className="w-5 h-5 text-emerald-300" />
              </div>
              <span className="font-extrabold text-lg text-gray-900">AgroLeaf AI</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Scientific plant pathology diagnostic tool powered by MobileNetV2 deep learning transfer models trained on verified agricultural datasets.
            </p>
            <div className="flex items-center space-x-2 text-xs font-semibold text-forest-700 bg-forest-50 py-1.5 px-2.5 rounded-lg border border-forest-100">
              <ShieldCheck className="w-4 h-4 text-forest-600" />
              <span>Tested on 3,007 Held-Out Samples</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Capabilities</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/scan" className="hover:text-forest-700 transition">AI Leaf Scanner</Link></li>
              <li><Link to="/library" className="hover:text-forest-700 transition">Crop Health Library</Link></li>
              <li><Link to="/field-assessment" className="hover:text-forest-700 transition">Field Assessment Tool</Link></li>
              <li><Link to="/history" className="hover:text-forest-700 transition">Scan History</Link></li>
              <li><Link to="/evaluation" className="hover:text-forest-700 transition">Model Metrics & Confusion Matrix</Link></li>
            </ul>
          </div>

          {/* Supported Crops */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Supported Crops (17 Classes)</h4>
            <ul className="space-y-2 text-xs text-gray-600">
              <li><strong>Corn (Maize):</strong> Rust, Gray Leaf Spot, Blight, Healthy</li>
              <li><strong>Potato:</strong> Early Blight, Late Blight, Healthy</li>
              <li><strong>Tomato:</strong> Bacterial Spot, Blights, Mold, Septoria, Spider Mites, Viruses, Healthy</li>
              <li className="text-[11px] text-gray-400">Strictly evidence-based IPM guidelines</li>
            </ul>
          </div>

          {/* Scientific Disclaimer */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Agronomic Notice</h4>
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-[11px] text-amber-900 space-y-2">
              <p className="font-semibold flex items-center space-x-1">
                <HeartHandshake className="w-3.5 h-3.5 text-amber-700" />
                <span>Diagnostic Advisory</span>
              </p>
              <p className="leading-normal">
                Prediction scores are algorithmic probabilities and do not replace physical agronomist laboratory assays. Always follow official pesticide product labels and local safety regulations.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>© {new Date().getFullYear()} AgroLeaf AI. Built for agricultural researchers, crop advisors, and growers.</p>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <span>PlantVillage Dataset</span>
            <span>•</span>
            <span>MobileNetV2 ONNX</span>
            <span>•</span>
            <span>Vercel Deployable</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
