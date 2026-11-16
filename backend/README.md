# AgroLeaf AI — Backend Inference Service

High-performance Python FastAPI service providing real machine learning model inference using an optimized MobileNetV2 ONNX model.

## Features
- **Real Inference**: Loads `agroleaf_mobilenetv2.onnx` via ONNX Runtime (CPU/GPU).
- **Embedded Preprocessing**: Resizes images to 224x224 and applies MobileNetV2 normalizations.
- **Uncertainty & Quality Filtering**: Evaluates Shannon entropy, brightness, blur variance, and vegetation presence.
- **Scientific Guidance Integration**: Returns evidence-based management guidance for all 17 supported conditions.

## Running Locally

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Start Uvicorn server
uvicorn backend.app.main:app --reload --port 8000
```

The interactive OpenAPI documentation will be available at `http://localhost:8000/docs`.
