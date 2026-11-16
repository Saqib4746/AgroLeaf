import React, { useState } from 'react';
import { 
  ClipboardList, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  Send, 
  Trees, 
  Bug, 
  Thermometer, 
  FileText,
  RotateCcw
} from 'lucide-react';
import { runPrediction } from '../services/modelInference';
import { PredictionResult } from '../types';

export const FieldAssessmentPage: React.FC = () => {
  const [crop, setCrop] = useState('Tomato');
  const [growthStage, setGrowthStage] = useState('Flowering / Fruit Set');
  const [affectedPct, setAffectedPct] = useState(15);
  const [leafImage, setLeafImage] = useState<string | null>(null);
  const [fieldImage, setFieldImage] = useState<string | null>(null);
  const [observedInsects, setObservedInsects] = useState<string[]>([]);
  const [observedSymptoms, setObservedSymptoms] = useState<string[]>([]);
  const [weatherNotes, setWeatherNotes] = useState('');
  const [fieldNotes, setFieldNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<{
    prediction?: PredictionResult;
    summary: string;
    actionPlan: string[];
  } | null>(null);

  const insectOptions = [
    'No visible insects',
    'Two-spotted spider mites (fine webs/tiny crawling specks)',
    'Whiteflies (fluttering tiny white insects)',
    'Aphids (green/black clusters on shoots)',
    'Corn earworms / Fruitworms',
    'Thrips (silver streaks)',
  ];

  const symptomOptions = [
    'Circular necrotic spots with target concentric rings',
    'Cinnamon-brown powdery pustules',
    'Rectangular lesions strictly bordered by leaf veins',
    'Water-soaked dark lesions with white mold on underside',
    'Fine yellow speckling / stippling on leaf surface',
    'Upward leaf curling and severe stunting',
    'Alternating light and dark green mosaic distortion',
    'Yellowing (chlorosis) of lower leaves',
  ];

  const handleToggleInsect = (item: string) => {
    if (item === 'No visible insects') {
      setObservedInsects(['No visible insects']);
      return;
    }
    const filtered = observedInsects.filter((i) => i !== 'No visible insects');
    if (filtered.includes(item)) {
      setObservedInsects(filtered.filter((i) => i !== item));
    } else {
      setObservedInsects([...filtered, item]);
    }
  };

  const handleToggleSymptom = (item: string) => {
    if (observedSymptoms.includes(item)) {
      setObservedSymptoms(observedSymptoms.filter((s) => s !== item));
    } else {
      setObservedSymptoms([...observedSymptoms, item]);
    }
  };

  const handleLeafUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (typeof ev.target?.result === 'string') {
          setLeafImage(ev.target.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleFieldUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (typeof ev.target?.result === 'string') {
          setFieldImage(ev.target.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmitAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    let pred: PredictionResult | undefined = undefined;
    if (leafImage) {
      try {
        pred = await runPrediction(leafImage);
      } catch (err) {
        console.warn('Leaf analysis error during field assessment:', err);
      }
    }

    // Synthesize holistic field agronomic summary
    const actionPlan: string[] = [];
    if (affectedPct > 20) {
      actionPlan.push('Severe Plot Exposure: Implement immediate containment pruning and isolate affected row sectors.');
    } else {
      actionPlan.push('Low to Moderate Plot Incidence: Spot-treat affected clusters without blanket field spraying.');
    }

    if (observedInsects.includes('Two-spotted spider mites (fine webs/tiny crawling specks)')) {
      actionPlan.push('Pest vector confirmed: Avoid broad-spectrum pyrethroids; release Neoseiulus californicus predatory mites or apply targeted horticultural oils.');
    }

    if (observedInsects.includes('Whiteflies (fluttering tiny white insects)')) {
      actionPlan.push('Virus Vector Alert: Whiteflies transmit TYLCV. Deploy yellow sticky monitor cards and insecticidal soaps immediately.');
    }

    actionPlan.push('Moisture Regulation: Check irrigation lines. Ensure leaves dry thoroughly before nightfall to impede fungal spore germination.');
    actionPlan.push('Sanitation: Remove and deeply bury or bag infected foliage at the perimeter of the field.');

    setAssessmentResult({
      prediction: pred,
      summary: `Field evaluation for ${crop} at '${growthStage}' stage. Estimated affected canopy coverage: ${affectedPct}%. ${
        pred ? `Neural model flagged: ${pred.predicted_condition} (${pred.confidence_percentage}% confidence).` : 'Visual symptoms logged.'
      }`,
      actionPlan,
    });

    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-forest-700 font-bold text-xs uppercase tracking-wider">
          <ClipboardList className="w-4 h-4" />
          <span>Multi-Factor Agronomic Scouting</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Field Health Assessment
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-2xl leading-relaxed">
          Record comprehensive field context — crop stage, observed damage %, insect vectors, weather notes — combined with neural leaf photo inference for holistic Integrated Pest Management decisions.
        </p>
      </div>

      {!assessmentResult ? (
        <form onSubmit={handleSubmitAssessment} className="space-y-8">
          {/* Card 1: Crop & Growth Stage */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-soft space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
              <Trees className="w-5 h-5 text-forest-700" />
              <span>1. Crop & Plot Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Select Crop
                </label>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-forest-600"
                >
                  <option value="Corn (Maize)">Corn (Maize)</option>
                  <option value="Potato">Potato</option>
                  <option value="Tomato">Tomato</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Growth Stage
                </label>
                <select
                  value={growthStage}
                  onChange={(e) => setGrowthStage(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-forest-600"
                >
                  <option value="Early Vegetative / Seedling">Early Vegetative / Seedling</option>
                  <option value="Mid Vegetative (V6 - V12)">Mid Vegetative (V6 - V12)</option>
                  <option value="Tasseling / Flowering">Tasseling / Flowering</option>
                  <option value="Flowering / Fruit Set">Flowering / Fruit Set</option>
                  <option value="Fruit Bulking / Maturation">Fruit Bulking / Maturation</option>
                  <option value="Harvest Readiness">Harvest Readiness</option>
                </select>
              </div>
            </div>

            {/* Severity Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Estimated Affected Canopy Coverage (%)
                </label>
                <span className="font-mono font-bold text-forest-800 text-sm bg-forest-50 px-2.5 py-0.5 rounded-lg border border-forest-200">
                  {affectedPct}% of plants
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={affectedPct}
                onChange={(e) => setAffectedPct(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-forest-700"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>Localized (&lt; 5%)</span>
                <span>Moderate (15-30%)</span>
                <span>Widespread (&gt; 50%)</span>
              </div>
            </div>
          </div>

          {/* Card 2: Photo Capture */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-soft space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
              <UploadCloud className="w-5 h-5 text-forest-700" />
              <span>2. Photographic Documentation</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Leaf close up */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                  Close-Up Leaf Photo (For AI Analysis)
                </span>
                <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 hover:border-forest-500 rounded-2xl cursor-pointer bg-gray-50/50 hover:bg-forest-50/30 transition text-center">
                  {leafImage ? (
                    <img src={leafImage} alt="Leaf preview" className="w-32 h-32 object-cover rounded-xl shadow-sm" />
                  ) : (
                    <div className="space-y-1">
                      <UploadCloud className="w-8 h-8 text-forest-700 mx-auto" />
                      <p className="text-xs font-bold text-gray-800">Upload Leaf Image</p>
                      <p className="text-[10px] text-gray-400">Triggers neural inference</p>
                    </div>
                  )}
                  <input type="file" accept="image/*" className="hidden" onChange={handleLeafUpload} />
                </label>
              </div>

              {/* Wide field canopy */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                  Field / Canopy Context Photo (Optional)
                </span>
                <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 hover:border-forest-500 rounded-2xl cursor-pointer bg-gray-50/50 hover:bg-forest-50/30 transition text-center">
                  {fieldImage ? (
                    <img src={fieldImage} alt="Field preview" className="w-32 h-32 object-cover rounded-xl shadow-sm" />
                  ) : (
                    <div className="space-y-1">
                      <UploadCloud className="w-8 h-8 text-gray-400 mx-auto" />
                      <p className="text-xs font-bold text-gray-800">Upload Field View</p>
                      <p className="text-[10px] text-gray-400">Contextual canopy record</p>
                    </div>
                  )}
                  <input type="file" accept="image/*" className="hidden" onChange={handleFieldUpload} />
                </label>
              </div>
            </div>
          </div>

          {/* Card 3: Insects & Symptoms Observed */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-soft space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
              <Bug className="w-5 h-5 text-forest-700" />
              <span>3. Visual Symptoms & Insect Observations</span>
            </h2>

            {/* Insects */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                Visible Insect Presence in Canopy
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {insectOptions.map((opt) => {
                  const checked = observedInsects.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleToggleInsect(opt)}
                      className={`p-3 rounded-xl border text-xs text-left font-medium flex items-center space-x-2 transition ${
                        checked
                          ? 'bg-forest-100 border-forest-400 text-forest-900 font-bold'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${checked ? 'bg-forest-700 border-forest-700 text-white' : 'border-gray-400'}`}>
                        {checked && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Symptoms */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                Observed Foliar Symptoms
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {symptomOptions.map((sym) => {
                  const checked = observedSymptoms.includes(sym);
                  return (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => handleToggleSymptom(sym)}
                      className={`p-3 rounded-xl border text-xs text-left font-medium flex items-center space-x-2 transition ${
                        checked
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${checked ? 'bg-forest-700 border-forest-700 text-white' : 'border-gray-400'}`}>
                        {checked && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <span>{sym}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 4: Weather & Notes */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-soft space-y-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
              <Thermometer className="w-5 h-5 text-forest-700" />
              <span>4. Environmental Context & Field Notes</span>
            </h2>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Recent Weather (Temperature, Rain, Dew, Humidity)
              </label>
              <input
                type="text"
                value={weatherNotes}
                onChange={(e) => setWeatherNotes(e.target.value)}
                placeholder="e.g. 3 consecutive days of overcast rain, high night humidity (85%), heavy morning dew..."
                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Field Observations & Historical Notes
              </label>
              <textarea
                rows={3}
                value={fieldNotes}
                onChange={(e) => setFieldNotes(e.target.value)}
                placeholder="e.g. Previous crop was tomato, drip irrigated, nitrogen fertilizer applied 10 days ago..."
                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl bg-forest-700 hover:bg-forest-800 text-white font-extrabold text-sm sm:text-base flex items-center justify-center space-x-2 shadow-lg shadow-forest-700/20 transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Evaluating Field Data...' : 'Generate Integrated Field Assessment'}</span>
          </button>
        </form>
      ) : (
        /* Assessment Results View */
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-forest-100 shadow-card space-y-8 animate-fadeIn">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <span className="text-xs font-bold text-forest-700 bg-forest-50 px-2.5 py-0.5 rounded-md border border-forest-200">
                Assessment Complete
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900 mt-1">
                Integrated Crop Scouting Summary
              </h2>
            </div>

            <button
              onClick={() => setAssessmentResult(null)}
              className="px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-800 font-bold text-xs flex items-center space-x-1.5 border border-gray-200 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Assessment</span>
            </button>
          </div>

          {/* Summary Banner */}
          <div className="bg-forest-50/70 p-5 rounded-2xl border border-forest-100 space-y-2">
            <h3 className="text-xs font-bold text-forest-900 uppercase tracking-wider">Field Situation Summary</h3>
            <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
              {assessmentResult.summary}
            </p>
          </div>

          {/* Neural Result if leaf uploaded */}
          {assessmentResult.prediction && (
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-3">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Neural Leaf Prediction</span>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-bold text-forest-900">{assessmentResult.prediction.predicted_condition}</h4>
                  <p className="text-xs text-gray-500 italic">{assessmentResult.prediction.condition_details?.scientific_name}</p>
                </div>
                <span className="text-xl font-mono font-bold text-forest-800">
                  {assessmentResult.prediction.confidence_percentage}%
                </span>
              </div>
            </div>
          )}

          {/* Action Plan */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-forest-700" />
              <span>Immediate Field Action Protocol</span>
            </h3>

            <div className="space-y-2">
              {assessmentResult.actionPlan.map((act, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white border border-gray-200 text-xs sm:text-sm text-gray-800 flex items-start space-x-3 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
