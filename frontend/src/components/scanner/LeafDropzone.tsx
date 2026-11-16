import React, { useRef, useState } from 'react';
import { 
  UploadCloud, 
  Camera, 
  ImageIcon, 
  AlertCircle, 
  Sparkles, 
  RefreshCw 
} from 'lucide-react';
import { validateImageFile } from '../../services/imageValidation';
import { LiveCameraModal } from './LiveCameraModal';

interface LeafDropzoneProps {
  onImageSelected: (dataUrl: string, file?: File) => void;
  isLoading: boolean;
}

export const LeafDropzone: React.FC<LeafDropzoneProps> = ({ onImageSelected, isLoading }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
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

  // Sample leaf presets for instant testing
  const samplePresets = [
    {
      name: 'Corn Rust (Spots)',
      crop: 'Corn (Maize)',
      color: 'bg-amber-100 text-amber-900 border-amber-300',
      generateSvg: () => {
        const canvas = document.createElement('canvas');
        canvas.width = 224;
        canvas.height = 224;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#4d7c0f';
        ctx.fillRect(0, 0, 224, 224);
        ctx.fillStyle = '#b45309';
        for (let i = 0; i < 40; i++) {
          const x = 30 + Math.random() * 160;
          const y = 20 + Math.random() * 180;
          ctx.beginPath();
          ctx.ellipse(x, y, 4, 8, 0.2, 0, Math.PI * 2);
          ctx.fill();
        }
        return canvas.toDataURL('image/jpeg');
      }
    },
    {
      name: 'Potato Blight (Brown patches)',
      crop: 'Potato',
      color: 'bg-stone-100 text-stone-900 border-stone-300',
      generateSvg: () => {
        const canvas = document.createElement('canvas');
        canvas.width = 224;
        canvas.height = 224;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#3f6212';
        ctx.fillRect(0, 0, 224, 224);
        ctx.fillStyle = '#292524';
        ctx.beginPath();
        ctx.arc(112, 112, 45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 4;
        ctx.stroke();
        return canvas.toDataURL('image/jpeg');
      }
    },
    {
      name: 'Healthy Tomato (Green leaf)',
      crop: 'Tomato',
      color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      generateSvg: () => {
        const canvas = document.createElement('canvas');
        canvas.width = 224;
        canvas.height = 224;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#15803d';
        ctx.fillRect(0, 0, 224, 224);
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(112, 20);
        ctx.lineTo(112, 204);
        ctx.stroke();
        return canvas.toDataURL('image/jpeg');
      }
    }
  ];

  return (
    <div className="space-y-4">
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

      {/* Quick Test Presets */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-forest-600" />
            <span>Don't have a photo handy? Try a quick sample:</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {samplePresets.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => onImageSelected(preset.generateSvg())}
              disabled={isLoading}
              className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition hover:shadow-sm ${preset.color}`}
            >
              <div>
                <p>{preset.name}</p>
                <p className="text-[10px] font-normal opacity-75">{preset.crop}</p>
              </div>
              <RefreshCw className="w-3.5 h-3.5 opacity-50" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
