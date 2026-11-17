import React, { useRef, useState } from 'react';
import { 
  UploadCloud, 
  Camera, 
  ImageIcon, 
  AlertCircle, 
  Sparkles, 
  Zap,
  ArrowRight,
  RefreshCw,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { validateImageFile } from '../../services/imageValidation';
import { LiveCameraModal } from './LiveCameraModal';

interface LeafDropzoneProps {
  onImageSelected: (dataUrl: string, file?: File) => void;
  isLoading: boolean;
}

interface SampleLeaf {
  id: string;
  name: string;
  crop: 'Corn' | 'Potato' | 'Tomato';
  cropIcon: string;
  scientificName: string;
  isHealthy: boolean;
  imagePath: string;
  symptomSummary: string;
}

export const SAMPLE_LEAVES: SampleLeaf[] = [
  // Corn Category
  {
    id: 'corn_rust',
    name: 'Common Rust',
    crop: 'Corn',
    cropIcon: '🌽',
    scientificName: 'Puccinia sorghi',
    isHealthy: false,
    imagePath: '/samples/corn_rust.jpg',
    symptomSummary: 'Brownish-red pustules on leaf surface',
  },
  {
    id: 'corn_blight',
    name: 'Northern Leaf Blight',
    crop: 'Corn',
    cropIcon: '🌽',
    scientificName: 'Exserohilum turcicum',
    isHealthy: false,
    imagePath: '/samples/corn_blight.jpg',
    symptomSummary: 'Long grayish-green elliptical lesions',
  },
  {
    id: 'corn_healthy',
    name: 'Healthy Corn Leaf',
    crop: 'Corn',
    cropIcon: '🌽',
    scientificName: 'Zea mays foliage',
    isHealthy: true,
    imagePath: '/samples/corn_healthy.jpg',
    symptomSummary: 'Vibrant green chlorophyll, zero lesions',
  },

  // Potato Category
  {
    id: 'potato_early_blight',
    name: 'Early Blight',
    crop: 'Potato',
    cropIcon: '🥔',
    scientificName: 'Alternaria solani',
    isHealthy: false,
    imagePath: '/samples/potato_early_blight.jpg',
    symptomSummary: 'Dark brown concentric target-board lesions',
  },
  {
    id: 'potato_late_blight',
    name: 'Late Blight',
    crop: 'Potato',
    cropIcon: '🥔',
    scientificName: 'Phytophthora infestans',
    isHealthy: false,
    imagePath: '/samples/potato_late_blight.jpg',
    symptomSummary: 'Water-soaked irregular necrotic spots',
  },
  {
    id: 'potato_healthy',
    name: 'Healthy Potato Leaf',
    crop: 'Potato',
    cropIcon: '🥔',
    scientificName: 'Solanum tuberosum',
    isHealthy: true,
    imagePath: '/samples/potato_healthy.jpg',
    symptomSummary: 'Intact green foliage without blemishes',
  },

  // Tomato Category
  {
    id: 'tomato_early_blight',
    name: 'Early Blight',
    crop: 'Tomato',
    cropIcon: '🍅',
    scientificName: 'Alternaria solani',
    isHealthy: false,
    imagePath: '/samples/tomato_early_blight.jpg',
    symptomSummary: 'Concentric ring spots with yellow halos',
  },
  {
    id: 'tomato_late_blight',
    name: 'Late Blight',
    crop: 'Tomato',
    cropIcon: '🍅',
    scientificName: 'Phytophthora infestans',
    isHealthy: false,
    imagePath: '/samples/tomato_late_blight.jpg',
    symptomSummary: 'Rapid dark necrotic foliage decay',
  },
  {
    id: 'tomato_bacterial_spot',
    name: 'Bacterial Spot',
    crop: 'Tomato',
    cropIcon: '🍅',
    scientificName: 'Xanthomonas campestris',
    isHealthy: false,
    imagePath: '/samples/tomato_bacterial_spot.jpg',
    symptomSummary: 'Small circular water-soaked dark specks',
  },
  {
    id: 'tomato_curl_virus',
    name: 'Yellow Leaf Curl',
    crop: 'Tomato',
    cropIcon: '🍅',
    scientificName: 'TYLCV Begomovirus',
    isHealthy: false,
    imagePath: '/samples/tomato_curl_virus.jpg',
    symptomSummary: 'Upward curled cupped leaves with chlorosis',
  },
  {
    id: 'tomato_healthy',
    name: 'Healthy Tomato Leaf',
    crop: 'Tomato',
    cropIcon: '🍅',
    scientificName: 'Solanum lycopersicum',
    isHealthy: true,
    imagePath: '/samples/tomato_healthy.jpg',
    symptomSummary: 'Crisp green compound leaflet structure',
  },
];

export const LeafDropzone: React.FC<LeafDropzoneProps> = ({ onImageSelected, isLoading }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [selectedCropCategory, setSelectedCropCategory] = useState<'All' | 'Corn' | 'Potato' | 'Tomato'>('All');
  const [isSampleLoading, setIsSampleLoading] = useState(false);
  const [showAllSamples, setShowAllSamples] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileProcess = (file: File) => {
    setErrorMessage(null);
    const val = validateImageFile(file);
    if (!val.isValid) {
      setErrorMessage(val.error || 'Invalid file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        onImageSelected(e.target.result, file);
      }
    };
    reader.onerror = () => setErrorMessage('Error reading image file');
    reader.readAsDataURL(file);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (isLoading) return;
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleCameraCapture = (dataUrl: string) => {
    setIsCameraOpen(false);
    onImageSelected(dataUrl);
  };

  const handleSelectSample = async (sample: SampleLeaf) => {
    if (isLoading || isSampleLoading) return;
    setIsSampleLoading(true);
    setErrorMessage(null);

    try {
      // Fetch the real image file as a blob and convert to DataURL for seamless inference
      const res = await fetch(sample.imagePath);
      if (!res.ok) throw new Error(`Could not load sample image (${res.status})`);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onload = (e) => {
        if (typeof e.target?.result === 'string') {
          onImageSelected(e.target.result);
        }
        setIsSampleLoading(false);
      };
      reader.onerror = () => {
        // Fallback to direct image path
        onImageSelected(sample.imagePath);
        setIsSampleLoading(false);
      };
      reader.readAsDataURL(blob);
    } catch (err: any) {
      console.warn('Sample fetch notice, using direct path fallback:', err);
      onImageSelected(sample.imagePath);
      setIsSampleLoading(false);
    }
  };

  const handleQuickSampleTest = () => {
    if (isLoading || isSampleLoading) return;
    // Filter available samples based on currently selected category if not 'All', or pick from all 11
    const pool = selectedCropCategory === 'All' 
      ? SAMPLE_LEAVES 
      : SAMPLE_LEAVES.filter(s => s.crop === selectedCropCategory);
    
    // Pick a random sample from the pool
    const randomIndex = Math.floor(Math.random() * pool.length);
    const chosenSample = pool[randomIndex] || SAMPLE_LEAVES[0];
    handleSelectSample(chosenSample);
  };

  const filteredSamples = SAMPLE_LEAVES.filter(
    (s) => selectedCropCategory === 'All' || s.crop === selectedCropCategory
  );

  const displayedSamples = showAllSamples ? filteredSamples : filteredSamples.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Live Camera Modal */}
      <LiveCameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCameraCapture}
      />

      {/* Main Upload Box */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={onDrop}
        className={`relative border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-200 overflow-hidden ${
          isDragOver
            ? 'border-forest-600 bg-forest-50/80 scale-[1.01]'
            : 'border-forest-300 bg-white hover:border-forest-500 hover:bg-forest-50/20'
        } ${isLoading ? 'opacity-60 cursor-not-allowed' : 'shadow-soft hover:shadow-card'}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileProcess(e.target.files[0]);
            }
          }}
        />

        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-forest-100 flex items-center justify-center text-forest-700 shadow-inner">
            <UploadCloud className="w-8 h-8 sm:w-10 sm:h-10 text-forest-700" />
          </div>

          <div className="space-y-1 max-w-md">
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              Check Your Plant Leaf
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              Take a live photo with your camera or pick a picture from your device
            </p>
          </div>

          {/* Two Big Friendly Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full max-w-sm">
            <button
              type="button"
              onClick={() => setIsCameraOpen(true)}
              disabled={isLoading}
              className="w-full sm:w-auto flex-1 px-5 py-3 rounded-2xl bg-forest-700 hover:bg-forest-800 text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
            >
              <Camera className="w-5 h-5 text-emerald-300" />
              <span>Take Photo</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="w-full sm:w-auto flex-1 px-5 py-3 rounded-2xl bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-200 font-extrabold text-sm flex items-center justify-center space-x-2 shadow-sm transition-all"
            >
              <ImageIcon className="w-5 h-5 text-forest-700" />
              <span>Choose File</span>
            </button>
          </div>

          <p className="text-xs text-gray-400 font-medium">
            Supports Tomato, Corn, and Potato leaves • Clear close-up gives best results
          </p>
        </div>
      </div>

      {/* Error alert */}
      {errorMessage && (
        <div className="flex items-center space-x-2 p-3.5 bg-red-50 border border-red-200 rounded-2xl text-red-800 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Real PlantVillage Leaf Samples Showcase */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/90 shadow-soft space-y-4">
        {/* Header with Title and Prominent Quick Test Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-1.5 bg-emerald-100 text-forest-700 rounded-lg">
                <Sparkles className="w-4 h-4" />
              </span>
              <h4 className="text-sm sm:text-base font-extrabold text-gray-900 tracking-tight">
                Don't have a photo handy? Try a real leaf sample:
              </h4>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Select authentic leaf photographs across Corn, Potato, and Tomato or test instantly with 1-click
            </p>
          </div>

          {/* Prominent Sample Test Button */}
          <button
            type="button"
            onClick={handleQuickSampleTest}
            disabled={isLoading || isSampleLoading}
            className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-forest-700 to-emerald-600 hover:from-forest-800 hover:to-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none shrink-0"
            title="Automatically selects an authentic leaf sample and runs neural diagnosis"
          >
            {isSampleLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-200" />
                <span>Loading Sample...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 text-yellow-300 animate-pulse" />
                <span>⚡ Quick Sample Test</span>
              </>
            )}
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'All', label: '🌱 All Categories', count: SAMPLE_LEAVES.length },
            { id: 'Corn', label: '🌽 Corn', count: SAMPLE_LEAVES.filter(s => s.crop === 'Corn').length },
            { id: 'Potato', label: '🥔 Potato', count: SAMPLE_LEAVES.filter(s => s.crop === 'Potato').length },
            { id: 'Tomato', label: '🍅 Tomato', count: SAMPLE_LEAVES.filter(s => s.crop === 'Tomato').length },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCropCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                selectedCropCategory === cat.id
                  ? 'bg-forest-800 text-white shadow-sm ring-1 ring-forest-600'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                selectedCropCategory === cat.id ? 'bg-forest-900/60 text-emerald-200' : 'bg-gray-200 text-gray-600'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Real Leaf Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {displayedSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleSelectSample(sample)}
              disabled={isLoading || isSampleLoading}
              className="group relative flex items-center space-x-3 p-2.5 rounded-2xl border border-gray-200/80 bg-white hover:bg-forest-50/40 hover:border-forest-400 hover:shadow-card transition-all text-left disabled:opacity-60 disabled:pointer-events-none"
            >
              {/* Leaf Thumbnail */}
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200 group-hover:border-forest-400 transition">
                <img
                  src={sample.imagePath}
                  alt={sample.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <span className="absolute bottom-1 right-1 text-[10px] leading-none px-1 py-0.5 rounded bg-black/60 text-white backdrop-blur-xs font-mono">
                  {sample.cropIcon}
                </span>
              </div>

              {/* Text / Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-1.5">
                  <h5 className="text-xs sm:text-sm font-extrabold text-gray-900 truncate group-hover:text-forest-800 transition">
                    {sample.name}
                  </h5>
                </div>

                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="text-[10px] font-bold text-gray-500">
                    {sample.crop}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.2 rounded-md ${
                      sample.isHealthy
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {sample.isHealthy ? 'Healthy Leaf' : 'Pathogen'}
                  </span>
                </div>

                <p className="text-[10px] text-gray-400 truncate mt-1 italic font-serif">
                  {sample.scientificName}
                </p>
              </div>

              {/* Hover Action Arrow */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity pr-1 text-forest-700 shrink-0">
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>

        {/* See More / Show Less Toggle Button */}
        {filteredSamples.length > 3 && (
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllSamples(!showAllSamples)}
              className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-2xl bg-forest-50 hover:bg-forest-100 text-forest-800 text-xs font-bold transition-all border border-forest-200/80 shadow-xs hover:shadow-sm active:scale-98"
            >
              {showAllSamples ? (
                <>
                  <span>Show Fewer Samples</span>
                  <ChevronUp className="w-4 h-4 text-forest-700" />
                </>
              ) : (
                <>
                  <span>See More Leaf Samples ({filteredSamples.length - 3} more)</span>
                  <ChevronDown className="w-4 h-4 text-forest-700" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
