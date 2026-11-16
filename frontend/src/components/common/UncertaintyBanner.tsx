import React from 'react';
import { AlertTriangle, HelpCircle, Camera, CheckCircle2 } from 'lucide-react';
import { ImageQualityAssessment } from '../../types';

interface UncertaintyBannerProps {
  notice?: string;
  imageQuality?: ImageQualityAssessment;
  confidenceScore: number;
}

export const UncertaintyBanner: React.FC<UncertaintyBannerProps> = ({
  notice,
  imageQuality,
  confidenceScore,
}) => {
  return (
    <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 shadow-sm text-amber-950 mb-6">
      <div className="flex items-start space-x-3.5">
        <div className="p-2 bg-amber-200/80 rounded-xl text-amber-800 shrink-0 mt-0.5">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="space-y-2 flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-amber-900 flex items-center space-x-2">
              <span>Uncertainty Advisory: Low Diagnostic Confidence</span>
            </h3>
            <span className="text-xs font-mono font-semibold bg-amber-200/60 text-amber-900 px-2 py-0.5 rounded-full">
              Confidence: {(confidenceScore * 100).toFixed(1)}%
            </span>
          </div>

          <p className="text-sm font-medium leading-relaxed text-amber-900">
            {notice ||
              'Unable to identify this condition confidently. Please upload a clearer photograph or consult an agricultural specialist.'}
          </p>

          {/* Quality check alerts if any */}
          {imageQuality && imageQuality.warnings.length > 0 && (
            <div className="mt-3 pt-3 border-t border-amber-200/80 text-xs space-y-1.5">
              <span className="font-bold text-amber-900 flex items-center space-x-1">
                <Camera className="w-3.5 h-3.5 text-amber-700" />
                <span>Observed Capture Factors:</span>
              </span>
              <ul className="list-disc list-inside space-y-0.5 text-amber-800 ml-1">
                {imageQuality.warnings.map((w, idx) => (
                  <li key={idx}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-white/80 rounded-xl p-3 border border-amber-200 text-xs text-amber-900 space-y-1">
            <p className="font-bold text-forest-900 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-forest-700" />
              <span>Recommended Follow-Up Steps:</span>
            </p>
            <p className="text-gray-700">
              1. Take a steady, well-lit close-up focusing directly on the leaf symptoms.<br />
              2. Avoid heavy shadows, background soil clutter, or extreme finger occlusion.<br />
              3. Compare the visible marks with the <strong>Health Library</strong> reference cards below.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
