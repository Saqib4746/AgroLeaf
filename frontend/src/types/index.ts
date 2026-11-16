export interface ConditionDetail {
  id: string;
  raw_class: string;
  crop: string;
  condition_name: string;
  category: 'Fungal' | 'Bacterial' | 'Viral' | 'Pest' | 'Healthy' | 'Oomycete';
  scientific_name: string;
  is_healthy: boolean;
  severity: 'None' | 'Low' | 'Moderate' | 'Moderate to High' | 'High' | 'Critical' | 'Critical / Emergency';
  description: string;
  symptoms: string[];
  possible_causes: string[];
  field_inspection: string[];
  cultural_management: string[];
  biological_control: string[];
  chemical_management: string[];
  prevention: string[];
  fertilizer_applicability: string;
  scientific_references: string[];
}

export interface PredictionAlternative {
  class_index: number;
  raw_class: string;
  condition_name: string;
  crop: string;
  probability: number;
  is_healthy: boolean;
}

export interface ImageQualityAssessment {
  is_valid: boolean;
  warnings: string[];
  brightness: number; // 0 - 255
  has_vegetation_color: boolean;
  blur_score: number;
}

export interface PredictionResult {
  id: string;
  timestamp: string;
  imageUrl?: string;
  predicted_crop: string;
  predicted_condition: string;
  raw_class: string;
  confidence_score: number;
  confidence_percentage: number;
  is_healthy: boolean;
  is_uncertain: boolean;
  uncertainty_notice?: string;
  entropy: number;
  alternatives: PredictionAlternative[];
  image_quality: ImageQualityAssessment;
  condition_details?: ConditionDetail;
  inference_time_ms?: number;
  inference_source?: 'browser_wasm' | 'backend_api';
}

export interface ScanHistoryItem {
  id: string;
  timestamp: string;
  thumbnail: string;
  predicted_crop: string;
  predicted_condition: string;
  raw_class: string;
  confidence_percentage: number;
  is_healthy: boolean;
  is_uncertain: boolean;
  result: PredictionResult;
}

export interface FieldAssessmentData {
  id: string;
  timestamp: string;
  farmer_name?: string;
  field_name?: string;
  crop: string;
  growth_stage: string;
  estimated_affected_percentage: number;
  observed_symptoms: string[];
  observed_pests: string[];
  leaf_image_url?: string;
  field_photo_url?: string;
  weather_notes?: string;
  field_notes?: string;
  scan_result?: PredictionResult;
}
