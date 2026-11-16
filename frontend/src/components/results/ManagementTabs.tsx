import React, { useState } from 'react';
import { 
  ConditionDetail 
} from '../../types';
import { 
  Eye, 
  HelpCircle, 
  Trees, 
  Bug, 
  FlaskConical, 
  ShieldAlert, 
  Sprout, 
  BookMarked,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface ManagementTabsProps {
  condition: ConditionDetail;
}

export const ManagementTabs: React.FC<ManagementTabsProps> = ({ condition }) => {
  const [activeTab, setActiveTab] = useState<
    'symptoms' | 'cultural' | 'biological' | 'chemical' | 'prevention' | 'fertilizer' | 'references'
  >('symptoms');

  const tabs = [
    { id: 'symptoms', label: 'Symptoms & Causes', icon: Eye },
    { id: 'cultural', label: 'Cultural Control', icon: Trees },
    { id: 'biological', label: 'Biological Control', icon: Bug },
    { id: 'chemical', label: 'Chemical Guidance', icon: FlaskConical },
    { id: 'prevention', label: 'Prevention Plan', icon: ShieldAlert },
    { id: 'fertilizer', label: 'Fertilizer Relevance', icon: Sprout },
    { id: 'references', label: 'Citations', icon: BookMarked },
  ] as const;

  return (
    <div className="bg-white rounded-3xl border border-forest-100 shadow-card overflow-hidden">
      {/* Tab Navigation Header */}
      <div className="border-b border-gray-100 bg-gray-50/50 p-2 sm:p-3 overflow-x-auto">
        <nav className="flex space-x-1 sm:space-x-2 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  active
                    ? 'bg-forest-700 text-white shadow-sm'
                    : 'text-gray-600 hover:text-forest-800 hover:bg-forest-50/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-emerald-300' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Body Content */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* TAB 1: Symptoms & Causes */}
        {activeTab === 'symptoms' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Condition Overview</h3>
              <p className="text-sm text-gray-700 leading-relaxed bg-forest-50/50 p-4 rounded-2xl border border-forest-100">
                {condition.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Symptoms */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-1.5">
                  <Eye className="w-4 h-4 text-forest-700" />
                  <span>Visible Foliar Symptoms</span>
                </h4>
                <ul className="space-y-2">
                  {condition.symptoms.map((s, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Causes */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-1.5">
                  <HelpCircle className="w-4 h-4 text-amber-700" />
                  <span>Etiology & Environmental Drivers</span>
                </h4>
                <ul className="space-y-2">
                  {condition.possible_causes.map((c, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Field Scouting */}
            {condition.field_inspection && condition.field_inspection.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                  Field Scouting Recommendations
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {condition.field_inspection.map((insp, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="font-bold text-forest-700">•</span>
                      <span>{insp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Cultural Management */}
        {activeTab === 'cultural' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Cultural & Agronomic Management</h3>
              <p className="text-xs text-gray-500">
                Non-chemical farm practices that alter the microclimate to suppress pathogen growth.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {condition.cultural_management.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-forest-50/60 border border-forest-100 text-xs sm:text-sm text-gray-800 flex items-start space-x-3"
                >
                  <Trees className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Biological Control */}
        {activeTab === 'biological' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Biological & Microbial Control</h3>
              <p className="text-xs text-gray-500">
                Beneficial organisms, predatory arthropods, and registered bio-fungicides / bio-pesticides.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {condition.biological_control.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-xs sm:text-sm text-gray-800 flex items-start space-x-3"
                >
                  <Bug className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Chemical Guidance */}
        {activeTab === 'chemical' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Chemical Considerations (Integrated Pest Management)</h3>
              <p className="text-xs text-gray-500">
                Scientific considerations for judicious chemical intervention adhering to resistance management (FRAC/IRAC).
              </p>
            </div>

            {/* Warning Box */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-1">
              <p className="font-bold flex items-center space-x-1.5 text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-700" />
                <span>Pesticide Stewardship Notice</span>
              </p>
              <p className="leading-relaxed">
                Chemical treatments should only be used after economic injury thresholds are met. Always comply with federal and local product labels, pre-harvest intervals (PHI), and safety equipment. Rotate fungicide/insecticide classes to prevent target resistance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {condition.chemical_management.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-800 flex items-start space-x-3"
                >
                  <FlaskConical className="w-5 h-5 text-gray-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Prevention */}
        {activeTab === 'prevention' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Prevention & Sanitation Protocols</h3>
              <p className="text-xs text-gray-500">
                Proactive hygiene to stop pathogen introduction and build long-term plot resilience.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {condition.prevention.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-forest-50/70 border border-forest-200/80 text-xs sm:text-sm text-gray-800 flex items-start space-x-3"
                >
                  <ShieldAlert className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: Fertilizer Relevance */}
        {activeTab === 'fertilizer' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Fertilizer Applicability & Soil Health</h3>
              <p className="text-xs text-gray-500">
                Scientific distinction between crop nutrition and disease management.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div className="flex items-center space-x-2 text-forest-900 font-extrabold text-sm">
                <Sprout className="w-5 h-5 text-forest-700" />
                <span>Core Agronomic Principle</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                {condition.fertilizer_applicability}
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 text-xs text-gray-700 space-y-2">
              <h4 className="font-bold text-gray-900 uppercase tracking-wide">Key Fertilizer Rules in Plant Pathology</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li><strong>Fertilizers are not pesticides:</strong> Applying nitrogen or phosphorus will not cure fungal, bacterial, or viral pathogens.</li>
                <li><strong>Excess Nitrogen Risks:</strong> Excessive vegetative nitrogen creates dense, humid canopies and thin leaf cuticles that encourage pathogen entry and spider mite reproduction.</li>
                <li><strong>Soil & Petiole Testing:</strong> Never guess nutrient deficiencies from a photograph alone. Always verify suspected chlorosis with certified laboratory soil or leaf tissue tests.</li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 7: References */}
        {activeTab === 'references' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Scientific References & Extension Bulletins</h3>
              <p className="text-xs text-gray-500">
                Peer-reviewed agricultural extension sources validating these management guidelines.
              </p>
            </div>

            <ul className="space-y-2">
              {condition.scientific_references.map((ref, idx) => (
                <li
                  key={idx}
                  className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 text-xs font-medium text-gray-700 flex items-center space-x-2.5"
                >
                  <BookMarked className="w-4 h-4 text-forest-700 shrink-0" />
                  <span>{ref}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
