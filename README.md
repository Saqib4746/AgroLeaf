# AgroLeaf AI — Intelligent Plant Health & Pest Detection System

> **Developed by [NanStack](https://www.nanstack.tech)** ([www.nanstack.tech](https://www.nanstack.tech))

[![Accuracy](https://img.shields.io/badge/Test%20Accuracy-92.35%25-brightgreen)](docs/model_evaluation.md)
[![Macro F1](https://img.shields.io/badge/Macro%20F1-89.86%25-green)](docs/model_evaluation.md)
[![Model](https://img.shields.io/badge/Architecture-MobileNetV2-blue)](ml/train_model.py)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel%20%2B%20WebAssembly-purple)](docs/deployment.md)

AgroLeaf AI is an agricultural AI web application that analyzes plant leaf photographs, identifies 17 diseases and pest-related conditions across three prioritized crops (**Corn**, **Potato**, and **Tomato**), and delivers scientifically reviewed, Integrated Pest Management (IPM) crop care recommendations.

---

## 1. Key Capabilities & Architecture

- **Genuine Machine Learning Inference**: Uses a MobileNetV2 transfer learning model trained on PlantVillage. Runs in-browser using **ONNX Runtime Web (WebAssembly with SIMD)** with zero server dependencies, or via a high-performance Python **FastAPI** backend.
- **Strict Anti-Fabrication Guarantee**: Zero mock predictions, random numbers, or hardcoded disease lookups. Every prediction is derived from real tensor operations and softmax probability distributions.
- **Uncertainty & Out-of-Distribution Rejection**: Detects blurry photographs, low lighting, or non-plant subjects via Shannon entropy and pixel heuristics. When uncertain, outputs an explicit advisory rather than guessing.
- **Structured Agronomic Guidance**: Connects every supported diagnosis to evidence-based cultural management, biological control, labeled chemical considerations, prevention checklists, and fertilizer applicability rules.
- **100% Vercel Deployable**: Optimized static bundle with client-side WebAssembly inference, providing sub-100ms predictions globally at zero cloud computing cost.

---

## 2. Supported Crops & Conditions (17 Classes)

| Crop | Supported Conditions & Pathogens | Pathogen Type | Test F1-Score |
| :--- | :--- | :--- | :--- |
| **Corn (Maize)** | Common Rust (*Puccinia sorghi*) | Fungal | **99.2%** |
| **Corn (Maize)** | Northern Leaf Blight (*Exserohilum turcicum*) | Fungal | **89.3%** |
| **Corn (Maize)** | Gray Leaf Spot (*Cercospora zeae-maydis*) | Fungal | **80.0%** |
| **Corn (Maize)** | Healthy Corn Foliage | Healthy | **99.4%** |
| **Potato** | Early Blight (*Alternaria solani*) | Fungal | **98.7%** |
| **Potato** | Late Blight (*Phytophthora infestans*) | Oomycete | **95.2%** |
| **Potato** | Healthy Potato Foliage | Healthy | **86.3%** |
| **Tomato** | Bacterial Spot (*Xanthomonas spp.*) | Bacterial | **92.8%** |
| **Tomato** | Early Blight (*Alternaria linariae*) | Fungal | **76.0%** |
| **Tomato** | Late Blight (*Phytophthora infestans*) | Oomycete | **86.3%** |
| **Tomato** | Leaf Mold (*Passalora fulva*) | Fungal | **86.5%** |
| **Tomato** | Septoria Leaf Spot (*Septoria lycopersici*) | Fungal | **84.0%** |
| **Tomato** | Two-spotted Spider Mite Injury (*Tetranychus urticae*) | Pest | **90.0%** |
| **Tomato** | Target Spot (*Corynespora cassiicola*) | Fungal | **82.7%** |
| **Tomato** | Tomato Yellow Leaf Curl Virus (TYLCV) | Viral (Begomovirus) | **98.4%** |
| **Tomato** | Tomato Mosaic Virus (ToMV) | Viral (Tobamovirus) | **87.0%** |
| **Tomato** | Healthy Tomato Foliage | Healthy | **96.0%** |

---

## 3. Empirical Model Evaluation

Evaluated on **3,007 held-out test images** using the official Google Colab trained checkpoint (`best_model.keras`):

- **Overall Test Accuracy**: **92.35%** (2,777 / 3,007 correct)
- **Macro Average Precision**: **90.48%**
- **Macro Average Recall**: **89.99%**
- **Macro F1-Score**: **89.86%**
- **Weighted F1-Score**: **92.26%**
- **Test Loss**: **0.2214**

See [`docs/model_evaluation.md`](docs/model_evaluation.md) for full confusion matrix and training curves.

---

## 4. Project Structure

```text
Agroleaf/
├── frontend/                     # React + TypeScript + Vite + Tailwind CSS
│   ├── public/
│   │   ├── model/               # agroleaf_mobilenetv2.onnx, class_names.json, crop_conditions.json
│   │   ├── evaluation/          # confusion_matrix.png, training_graphs.png, evaluation_report.json
│   │   └── wasm/                # ONNX Runtime WebAssembly binaries
│   ├── src/
│   │   ├── components/          # Dropzone, Progress, Overview, Tabs, Modals
│   │   ├── pages/               # Home, Scanner, Library, FieldAssessment, History, Evaluation
│   │   ├── services/            # modelInference.ts, imageValidation.ts, knowledgeBase.ts, historyStorage.ts
│   │   └── types/               # TypeScript interfaces
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                      # Python FastAPI inference backend (alternative architecture)
│   ├── app/
│   │   └── main.py              # Prediction, quality check, and knowledge endpoints
│   ├── model/                   # agroleaf_mobilenetv2.onnx
│   └── requirements.txt
│
├── ml/                           # Machine learning pipeline scripts
│   ├── prepare_dataset.py       # PlantVillage download, cleaning & group-splitting
│   ├── train_model.py           # MobileNetV2 transfer learning & fine-tuning
│   ├── evaluate_model.py        # Metrics computation & classification report
│   ├── export_model.py          # Keras to optimized ONNX conversion
│   ├── verify_conversion.py     # Numeric parity & forward-pass verification
│   ├── test_predictions.py     # End-to-end inference verification
│   └── notebooks/
│       └── agroleaf_training.ipynb  # Google Colab training notebook
│
├── data/
│   └── knowledge_base/
│       └── crop_conditions.json # Evidence-based agronomic knowledge base
│
├── docs/
│   ├── dataset_sources.md       # PlantVillage, PlantDoc, and IP102 documentation
│   ├── model_evaluation.md      # Performance metrics and limitation discussion
│   └── deployment.md            # Vercel setup & configuration guide
│
├── model_artifacts/              # Colab training artifacts (keras, onnx, metrics)
├── vercel.json                  # Production Vercel deployment configuration
├── .gitignore
└── README.md
```

---

## 5. Local Setup & Execution

### Prerequisites
- Node.js v18+ and pnpm (or npm)
- Python 3.10+ (optional, for backend or ML scripts)

### A. Run Frontend (Client-Side WASM Inference)
```bash
cd frontend
pnpm install
pnpm run dev
```
Open `http://localhost:3000` in your browser. Real machine learning inference will execute locally in your browser.

### B. Run Python Backend (Optional Alternative Architecture)
```bash
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```
Interactive Swagger docs: `http://localhost:8000/docs`.

### C. Verify Model Parity
```bash
python ml/verify_conversion.py
python ml/test_predictions.py
```

---

## 6. Vercel Deployment

The application is pre-configured for Vercel deployment:

1. Import this repository into Vercel.
2. Settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend` (or repository root using the included `vercel.json`)
   - **Build Command**: `pnpm run build` (or `npm run build`)
   - **Output Directory**: `dist`
3. Click **Deploy**.

The static ONNX model and WebAssembly engine will be served directly from Vercel's Edge CDN.

---

## 7. Agronomic Guidelines & Disclaimers

1. **Fertilizers are not pesticides**: Fertilizers treat soil and physiological deficiencies, not fungal, bacterial, or viral diseases. Excessive vegetative nitrogen exacerbates fungal leaf blights and spider mite reproduction.
2. **Integrated Pest Management**: Always prioritize cultural sanitation (pruning, crop rotation, drip irrigation) and biological controls before applying registered chemicals.
3. **Assistance Notice**: This AI system is an agronomic advisory tool and does not substitute on-site crop scouting by certified plant pathologists.
