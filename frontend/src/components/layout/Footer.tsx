import React from 'react';
import { Sprout, ShieldCheck, HeartHandshake, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-forest-100 text-gray-600 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & University Supervision Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <img
                src="/uon-logo.jpg"
                alt="University of Narowal Logo"
                className="h-12 w-auto object-contain rounded-lg drop-shadow-xs"
              />
              <div>
                <span className="font-extrabold text-lg text-gray-900 block leading-tight">AgroLeaf AI</span>
                <span className="text-xs font-bold text-forest-700">Department of Botany</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              Academic plant pathology diagnostic and Integrated Pest Management (IPM) system developed for crop health protection.
            </p>

            {/* Supervisor & Academic Affiliation Card */}
            <div className="bg-gradient-to-br from-forest-50 to-emerald-50/50 border border-forest-200/80 rounded-2xl p-3.5 text-xs space-y-1 shadow-2xs">
              <div className="flex items-center space-x-1.5 text-forest-700">
                <GraduationCap className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Project Supervision</span>
              </div>
              <p className="text-sm font-extrabold text-gray-900">
                Supervisor: Dr. Aqsa Malik
              </p>
              <p className="text-xs font-bold text-forest-800">
                Department of Botany
              </p>
              <p className="text-[11px] text-gray-600 font-medium">
                University of Narowal
              </p>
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
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Botanical Notice</h4>
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 text-[11px] text-amber-900 space-y-2">
              <p className="font-semibold flex items-center space-x-1">
                <HeartHandshake className="w-3.5 h-3.5 text-amber-700" />
                <span>Diagnostic Advisory</span>
              </p>
              <p className="leading-normal">
                This tool serves as an academic decision-support aid. Clinical laboratory assays and on-site agronomist inspections are recommended for certified chemical treatment programs.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Strip with Department of Botany & Supervisor Credit */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p className="flex items-center flex-wrap gap-1 text-center sm:text-left">
            <span>© {new Date().getFullYear()} AgroLeaf AI •</span>
            <span className="font-bold text-forest-800">Department of Botany</span>
            <span>• University of Narowal •</span>
            <span className="font-semibold text-gray-800">Supervisor: Dr. Aqsa Malik</span>
          </p>
          <div className="flex items-center space-x-3 text-gray-400 text-[11px]">
            <span>Plant Pathology Research</span>
            <span>•</span>
            <span>MobileNetV2 Neural Architecture</span>
            <span>•</span>
            <span>University of Narowal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
