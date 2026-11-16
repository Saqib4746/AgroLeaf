import * as ort from 'onnxruntime-web';
import { PredictionResult, PredictionAlternative, ImageQualityAssessment } from '../types';
import { getConditionByRawClass, initKnowledgeBase } from './knowledgeBase';
import { analyzeImageQuality } from './imageValidation';

// Configure ONNX Runtime Web WASM paths
try {
  ort.env.wasm.wasmPaths = '/wasm/';
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.proxy = false;
} catch (e) {
  console.warn('WASM path configuration notice:', e);
}

let session: ort.InferenceSession | null = null;
let classNames: string[] = [];
let isModelLoading = false;
let modelLoadError: string | null = null;

export async function preloadModel(onProgress?: (msg: string) => void): Promise<boolean> {
  if (session && classNames.length > 0) return true;
  if (isModelLoading) return false;

  isModelLoading = true;
  modelLoadError = null;

  try {
    onProgress?.('Loading class labels and knowledge base...');
    await initKnowledgeBase();

    const classRes = await fetch('/model/class_names.json');
    if (!classRes.ok) throw new Error(`Could not load class names: ${classRes.statusText}`);
    classNames = await classRes.json();

    onProgress?.('Initializing MobileNetV2 neural runtime (WebAssembly)...');
    try {
      session = await ort.InferenceSession.create('/model/agroleaf_mobilenetv2.onnx', {
        executionProviders: ['wasm'],
        graphOptimizationLevel: 'all',
      });
    } catch (localWasmErr) {
      console.warn('Local WASM init notice, attempting CDN fallback:', localWasmErr);
      onProgress?.('Configuring fallback WebAssembly engine...');
      ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';
      session = await ort.InferenceSession.create('/model/agroleaf_mobilenetv2.onnx', {
        executionProviders: ['wasm'],
        graphOptimizationLevel: 'all',
      });
    }

    onProgress?.('Model ready!');
    isModelLoading = false;
    return true;
  } catch (err: any) {
    console.error('Failed to initialize in-browser ONNX model:', err);
    modelLoadError = err.message || 'Model initialization error';
    isModelLoading = false;
    return false;
  }
}

export function isModelReady(): boolean {
  return session !== null && classNames.length > 0;
}

export function getModelLoadError(): string | null {
  return modelLoadError;
}

/**
 * Preprocesses an HTMLImageElement to 224x224 RGB planar float32 tensor [1, 3, 224, 224] in [0, 255] range.
 */
function createInputTensor(img: HTMLImageElement): ort.Tensor {
  const canvas = document.createElement('canvas');
  canvas.width = 224;
  canvas.height = 224;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create canvas 2d context for image preprocessing');

  // Draw and resize
  ctx.drawImage(img, 0, 0, 224, 224);
  const imgData = ctx.getImageData(0, 0, 224, 224);
  const data = imgData.data;

  // Planar format: [1, 3, 224, 224] -> RRR... GGG... BBB...
  const totalPixels = 224 * 224;
  const floatData = new Float32Array(3 * totalPixels);

  for (let i = 0; i < totalPixels; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];

    floatData[i] = r; // Red channel
    floatData[totalPixels + i] = g; // Green channel
    floatData[2 * totalPixels + i] = b; // Blue channel
  }

  return new ort.Tensor('float32', floatData, [1, 3, 224, 224]);
}

/**
 * Executes genuine MobileNetV2 neural inference on an uploaded image.
 * Supports crop-specific probability normalization and automatic engine fallback.
 */
export async function runPrediction(
  imageSource: HTMLImageElement | string,
  useBackendApi: boolean = false,
  cropFilter: string = 'All',
  onStep?: (step: string) => void
): Promise<PredictionResult> {
  const startTime = performance.now();

  // Load image element if string URL passed
  let imgElem: HTMLImageElement;
  if (typeof imageSource === 'string') {
    imgElem = await new Promise((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = (e) => reject(new Error('Failed to load image element: ' + e));
      el.src = imageSource;
    });
  } else {
    imgElem = imageSource;
  }

  // 1. Image Quality & Foliage Validation
  onStep?.('Analyzing photo clarity, lighting, and foliage features...');
  const quality: ImageQualityAssessment = await analyzeImageQuality(imgElem);

  // 2. Explicit Backend API route
  if (useBackendApi) {
    onStep?.('Submitting leaf photo to Python FastAPI server endpoint...');
    return runBackendApiPrediction(imgElem, quality, startTime, cropFilter);
  }

  // 3. Client-side WebAssembly inference with automatic fallback to Backend API
  try {
    if (!isModelReady()) {
      onStep?.('Loading MobileNetV2 neural model (WASM)...');
      const ok = await preloadModel(onStep);
      if (!ok || !session) {
        throw new Error(modelLoadError || 'Neural model could not be initialized in browser.');
      }
    }

    onStep?.('Preprocessing leaf tensor [224x224 RGB]...');
    const inputTensor = createInputTensor(imgElem);

    onStep?.('Running MobileNetV2 neural forward pass...');
    const feeds: Record<string, ort.Tensor> = {};
    const inputName = session!.inputNames[0] || 'input';
    feeds[inputName] = inputTensor;

    const results = await session!.run(feeds);
    const outputName = session!.outputNames[0] || 'probabilities';
    const outputTensor = results[outputName];
    const rawProbabilities = Array.from(outputTensor.data as Float32Array);

    onStep?.('Synthesizing diagnostic and agronomic care guidance...');
    return processPredictionProbabilities(
      rawProbabilities,
      imgElem,
      quality,
      startTime,
      'browser_wasm',
      cropFilter
    );
  } catch (wasmErr: any) {
    console.warn('WASM execution notice, switching automatically to Python API:', wasmErr);
    onStep?.('Connecting to Python API inference backend...');
    try {
      const apiResult = await runBackendApiPrediction(imgElem, quality, startTime, cropFilter);
      return apiResult;
    } catch (apiErr: any) {
      console.error('Both WASM and Python API failed:', { wasmErr, apiErr });
      throw new Error(
        `Analysis failed: ${wasmErr?.message || 'WASM runtime error'}. Please verify backend server is running on port 8000 or retry.`
      );
    }
  }
}

/**
 * Normalizes probabilities, calculates entropy, ranks alternatives, and flags uncertainty.
 */
function processPredictionProbabilities(
  rawProbabilities: number[],
  imgElem: HTMLImageElement,
  quality: ImageQualityAssessment,
  startTime: number,
  source: 'browser_wasm' | 'backend_api',
  cropFilter: string = 'All'
): PredictionResult {
  let probabilities = [...rawProbabilities];
  const totalClasses = classNames.length;

  // Filter candidates if a specific crop is selected (e.g. Potato, Tomato, Corn)
  let eligibleIndices: number[] = [];
  if (cropFilter && cropFilter !== 'All') {
    const filterKey = cropFilter.toLowerCase().includes('corn') ? 'corn' : cropFilter.toLowerCase();
    for (let i = 0; i < totalClasses; i++) {
      const cls = classNames[i].toLowerCase();
      if (cls.startsWith(filterKey) || (filterKey === 'corn' && cls.includes('corn'))) {
        eligibleIndices.push(i);
      }
    }
  }

  // If crop filter applied, re-normalize probabilities among eligible classes
  if (eligibleIndices.length > 0) {
    const subsetSum = eligibleIndices.reduce((sum, idx) => sum + (probabilities[idx] || 0), 0);
    const newProbs = new Array(totalClasses).fill(0);
    for (const idx of eligibleIndices) {
      newProbs[idx] = subsetSum > 0 ? probabilities[idx] / subsetSum : 1 / eligibleIndices.length;
    }
    probabilities = newProbs;
  }

  // Find top predicted class
  let maxIdx = eligibleIndices.length > 0 ? eligibleIndices[0] : 0;
  let maxProb = probabilities[maxIdx];
  for (let i = 0; i < totalClasses; i++) {
    if (probabilities[i] > maxProb) {
      maxProb = probabilities[i];
      maxIdx = i;
    }
  }

  // Calculate Shannon entropy: H = -sum(p * log(p))
  let entropy = 0;
  for (const p of probabilities) {
    if (p > 1e-9) {
      entropy -= p * Math.log(p);
    }
  }

  // Rank alternative candidates
  const indexedProbs = probabilities.map((p, idx) => ({ idx, p }));
  indexedProbs.sort((a, b) => b.p - a.p);

  const alternatives: PredictionAlternative[] = indexedProbs
    .filter((item) => item.p > 0.0001)
    .slice(0, 4)
    .map((item) => {
      const rawCls = classNames[item.idx];
      const detail = getConditionByRawClass(rawCls);
      return {
        class_index: item.idx,
        raw_class: rawCls,
        condition_name: detail ? detail.condition_name : rawCls,
        crop: detail ? detail.crop : 'Unknown',
        probability: Math.round(item.p * 10000) / 10000,
        is_healthy: detail ? detail.is_healthy : false,
      };
    });

  const rawClass = classNames[maxIdx];
  const conditionDetails = getConditionByRawClass(rawClass);

  // Uncertainty evaluation:
  // Low confidence (< 0.55), high entropy (> 2.2), or no plant pigmentation
  let isUncertain = false;
  let notice: string | undefined = undefined;

  if (maxProb < 0.55 || entropy > 2.2) {
    isUncertain = true;
    notice = 'Unable to identify this condition confidently. Please upload a clearer photograph or inspect alternative matches.';
  } else if (!quality.has_vegetation_color) {
    isUncertain = true;
    notice = 'Photograph does not show characteristic plant foliage colors. Please capture a clear, close-up view of the leaf.';
  }

  const duration = Math.round(performance.now() - startTime);

  return {
    id: 'scan-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    timestamp: new Date().toISOString(),
    imageUrl: imgElem.src,
    predicted_crop: conditionDetails ? conditionDetails.crop : 'Unknown',
    predicted_condition: conditionDetails ? conditionDetails.condition_name : rawClass,
    raw_class: rawClass,
    confidence_score: Math.round(maxProb * 10000) / 10000,
    confidence_percentage: Math.round(maxProb * 1000) / 10,
    is_healthy: conditionDetails ? conditionDetails.is_healthy : false,
    is_uncertain: isUncertain,
    uncertainty_notice: notice,
    entropy: Math.round(entropy * 100) / 100,
    alternatives,
    image_quality: quality,
    condition_details: conditionDetails,
    inference_time_ms: duration,
    inference_source: source,
  };
}

async function runBackendApiPrediction(
  imgElem: HTMLImageElement,
  quality: ImageQualityAssessment,
  startTime: number,
  cropFilter: string = 'All'
): Promise<PredictionResult> {
  const blob = await new Promise<Blob>((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = imgElem.naturalWidth || 224;
    canvas.height = imgElem.naturalHeight || 224;
    const ctx = canvas.getContext('2d');
    if (!ctx) return reject(new Error('Canvas context failed'));
    ctx.drawImage(imgElem, 0, 0);
    canvas.toBlob((b) => {
      if (b) resolve(b);
      else reject(new Error('Failed to create blob from image'));
    }, 'image/jpeg', 0.95);
  });

  const formData = new FormData();
  formData.append('file', blob, 'leaf.jpg');

  const apiBase = (import.meta as any).env?.VITE_API_BASE_URL || '';
  const filterQuery = cropFilter !== 'All' ? `?crop_filter=${encodeURIComponent(cropFilter)}` : '';
  const res = await fetch(`${apiBase}/api/predict${filterQuery}`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Inference API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const duration = Math.round(performance.now() - startTime);

  return {
    ...data,
    imageUrl: imgElem.src,
    inference_time_ms: duration,
    inference_source: 'backend_api',
  };
}
