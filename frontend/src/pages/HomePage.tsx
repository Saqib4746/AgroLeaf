import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ScanLine, 
  BookOpen, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle, 
  Cpu, 
  ArrowRight,
  Leaf,
  Bug,
  Trees,
  Layers,
  Award,
  ExternalLink
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const supportedCrops = [
    {
      name: 'Corn (Maize)',
      latin: 'Zea mays',
      classes: 4,
      conditions: ['Common Rust', 'Gray Leaf Spot', 'Northern Leaf Blight', 'Healthy Foliage'],
      color: 'from-amber-500 to-yellow-600',
      bgLight: 'bg-amber-50 border-amber-200',
    },
    {
      name: 'Potato',
      latin: 'Solanum tuberosum',
      classes: 3,
      conditions: ['Early Blight (Target spot)', 'Late Blight (Emergency)', 'Healthy Foliage'],
      color: 'from-stone-600 to-amber-700',
      bgLight: 'bg-stone-50 border-stone-200',
    },
    {
      name: 'Tomato',
      latin: 'Solanum lycopersicum',
      classes: 10,
      conditions: [
        'Bacterial Spot', 'Early Blight', 'Late Blight', 'Leaf Mold', 
        'Septoria Spot', 'Spider Mites', 'Target Spot', 'TYLCV', 'Mosaic Virus', 'Healthy'
      ],
      color: 'from-rose-600 to-red-700',
      bgLight: 'bg-rose-50 border-rose-200',
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 pb-12 bg-botanical-mesh border-b border-forest-100 rounded-b-[40px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Trust Pill */}
              <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm border border-forest-200 text-forest-800 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-forest-600" />
                <span>MobileNetV2 Deep Learning • 92.35% Benchmark Accuracy</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
                Intelligent Plant Health &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-forest-700 via-forest-600 to-emerald-600">
                  Pest Detection
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Analyze leaf photographs in real time using a genuinely trained neural model.
                Identify 17 crop diseases, pest injuries, and healthy states across Corn, Potato, and Tomato with evidence-based Integrated Pest Management (IPM) guidance.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/scan"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-forest-700 hover:bg-forest-800 text-white font-extrabold text-sm sm:text-base flex items-center justify-center space-x-2.5 shadow-lg shadow-forest-700/25 hover:shadow-xl transition-all hover:-translate-y-0.5"
                >
                  <ScanLine className="w-5 h-5 text-emerald-300" />
                  <span>Scan Leaf Now</span>
                  <ArrowRight className="w-4 h-4 text-emerald-300" />
                </Link>

                <Link
                  to="/library"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm sm:text-base border border-gray-200 flex items-center justify-center space-x-2 shadow-sm transition-all"
                >
                  <BookOpen className="w-4 h-4 text-forest-700" />
                  <span>Explore Health Library</span>
                </Link>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-500 font-medium">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Runs 100% Client-Side in Browser</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Zero Fake Predictions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Offline Ready & Private</span>
                </div>
              </div>
            </div>

            {/* Right Card / Interactive Preview */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-elevated border border-forest-100/80 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Live AI Diagnostic</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                    WASM Engine
                  </span>
                </div>

                {/* Sample Leaf Showcase Card */}
                <div className="relative rounded-2xl overflow-hidden bg-forest-950 aspect-video flex items-center justify-center group shadow-inner">
                  <img
                    src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='225' viewBox='0 0 400 225'><rect width='400' height='225' fill='%2314532d'/><path d='M50 200 C 120 50, 280 50, 350 200 C 250 180, 150 180, 50 200' fill='%2316a34a'/><path d='M80 180 Q 200 40 320 180' stroke='%234ade80' stroke-width='4' fill='none'/><circle cx='180' cy='110' r='18' fill='%2378350f'/><circle cx='230' cy='130' r='14' fill='%2378350f'/><circle cx='150' cy='140' r='12' fill='%2378350f'/></svg>"
                    alt="Sample leaf preview"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">Sample Diagnostic</span>
                    <p className="text-sm font-bold">Tomato: Early Blight (Alternaria solani)</p>
                  </div>
                </div>

                {/* Live Diagnostic Metrics */}
                <div className="space-y-3 pt-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 font-medium">Diagnostic Status</span>
                    <span className="font-bold text-forest-800 text-xs px-2.5 py-0.5 bg-forest-50 border border-forest-100 rounded-full flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>Identified Condition</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-left">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase">Pathogen</span>
                      <span className="text-xs font-bold text-gray-800">Alternaria linariae</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-left">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase">Inference Time</span>
                      <span className="text-xs font-mono font-bold text-forest-700">~62 ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP WORKFLOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold tracking-wider uppercase text-forest-700 bg-forest-50 px-3 py-1 rounded-full border border-forest-100">
            How It Works
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            From Leaf Capture to Evidence-Based Action
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            A scientifically validated pipeline designed to eliminate guesswork and support responsible crop care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white rounded-3xl p-7 border border-forest-100 shadow-soft hover:shadow-card transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-700 flex items-center justify-center font-extrabold text-lg shadow-inner">
              1
            </div>
            <h3 className="text-lg font-bold text-gray-900">Upload or Snap Leaf</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Capture a clear, well-illuminated photograph of an affected or healthy leaf using your smartphone or desktop browser.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-3xl p-7 border border-forest-100 shadow-soft hover:shadow-card transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-700 flex items-center justify-center font-extrabold text-lg shadow-inner">
              2
            </div>
            <h3 className="text-lg font-bold text-gray-900">Neural Network Inference</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              The MobileNetV2 model executes directly in your browser via WebAssembly, identifying leaf health conditions and pathogens in under 100ms.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-3xl p-7 border border-forest-100 shadow-soft hover:shadow-card transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-700 flex items-center justify-center font-extrabold text-lg shadow-inner">
              3
            </div>
            <h3 className="text-lg font-bold text-gray-900">Evidence-Based Recommendations</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Receive structured Integrated Pest Management guidance: cultural sanitation, biocontrol, labeled chemical cautions, and fertilizer rules.
            </p>
          </div>
        </div>
      </section>

      {/* SUPPORTED CROPS & 17 CLASSES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-900 rounded-[36px] p-8 sm:p-14 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-forest-800 px-3 py-1 rounded-full border border-forest-700">
                17 Supported Conditions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Prioritized Agricultural Crops
              </h2>
              <p className="text-sm text-emerald-100 leading-relaxed">
                Trained and evaluated specifically on three staple crops with verified class boundaries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {supportedCrops.map((crop) => (
                <div
                  key={crop.name}
                  className="bg-forest-800/80 rounded-2xl p-6 border border-forest-700/80 space-y-4 hover:bg-forest-800 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-lg text-white">{crop.name}</h3>
                      <p className="text-xs text-emerald-300 italic">{crop.latin}</p>
                    </div>
                    <span className="bg-forest-950 text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-lg border border-forest-700">
                      {crop.classes} Classes
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs text-emerald-100">
                    {crop.conditions.map((cond, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-forest-800 text-xs text-emerald-200">
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Overall Benchmark: 92.35% Test Accuracy • 89.86% Macro F1 Score</span>
              </div>
              <Link
                to="/evaluation"
                className="text-white hover:text-emerald-300 font-bold flex items-center space-x-1.5 underline underline-offset-4"
              >
                <span>View Full Confusion Matrix & Training Metrics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCIENTIFIC INTEGRITY PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-3">
            <div className="p-3 bg-emerald-50 rounded-2xl w-fit text-forest-700">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-gray-900">Uncertainty Warning System</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              When photographs are blurry, poorly illuminated, non-leaf, or outside the 17 supported classes, the model flags uncertainty instead of guessing.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-3">
            <div className="p-3 bg-emerald-50 rounded-2xl w-fit text-forest-700">
              <Trees className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-gray-900">Integrated Pest Management</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Prioritizes cultural and biological controls before chemical intervention. Strictly complies with FRAC and IRAC resistance rotation protocols.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-3">
            <div className="p-3 bg-emerald-50 rounded-2xl w-fit text-forest-700">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-gray-900">Nutrition vs. Pathology</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Scientifically separates fertilizer needs from disease control. Advises against excessive nitrogen that accelerates fungal and mite outbreaks.
            </p>
          </div>
        </div>
      </section>

      {/* DEVELOPED BY NANSTACK CALLOUT (NanStack Brand Theme) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#001833] via-[#002855] to-[#004b87] rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-[#0077b6]/40">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left z-10">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-2.5 shadow-md shrink-0 flex items-center justify-center">
              <img
                src="/nanstack-logo.png"
                alt="NanStack"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#38bdf8] uppercase tracking-wider flex items-center justify-center sm:justify-start space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>Engineering & Development</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Developed by NanStack
              </h3>
              <p className="text-xs sm:text-sm text-gray-200 max-w-xl font-medium leading-relaxed">
                AgroLeaf AI was engineered by NanStack — building cutting-edge artificial intelligence, agricultural computer vision, and high-performance full-stack web applications.
              </p>
            </div>
          </div>

          <a
            href="https://www.nanstack.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 px-6 py-3.5 rounded-2xl bg-[#0077b6] hover:bg-[#0096c7] text-white font-extrabold text-sm sm:text-base flex items-center space-x-2.5 shadow-lg shadow-[#0077b6]/40 hover:shadow-xl transition-all shrink-0 border border-[#38bdf8]/40 group"
          >
            <span>Visit www.nanstack.tech</span>
            <ExternalLink className="w-4 h-4 text-[#e0f2fe] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </section>
    </div>
  );
};
