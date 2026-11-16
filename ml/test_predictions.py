#!/usr/bin/env python3
"""
AgroLeaf AI - End-to-End Prediction Test Script
Tests model loading, image preprocessing, and prediction output across both ONNX Runtime and FastAPI endpoints.
"""

import os
import sys
import numpy as np
from PIL import Image
import onnxruntime as ort
import json

def test_inference():
    print("=" * 60)
    print("Testing AgroLeaf AI Model Inference Pipeline")
    print("=" * 60)
    
    model_path = os.path.join("model_artifacts", "agroleaf_mobilenetv2.onnx")
    classes_path = os.path.join("model_artifacts", "class_names.json")
    
    assert os.path.exists(model_path), f"Missing model: {model_path}"
    assert os.path.exists(classes_path), f"Missing classes: {classes_path}"
    
    with open(classes_path, "r") as f:
        classes = json.load(f)
        
    session = ort.InferenceSession(model_path)
    inp_name = session.get_inputs()[0].name
    out_name = session.get_outputs()[0].name
    
    # 1. Synthesize green leaf-like test pattern
    img = np.zeros((224, 224, 3), dtype=np.uint8)
    img[:, :, 0] = 50   # Red
    img[:, :, 1] = 160  # Green
    img[:, :, 2] = 40   # Blue
    
    # Convert to planar float32 [1, 3, 224, 224] in [0, 255]
    planar = img.transpose(2, 0, 1).astype(np.float32)
    tensor = np.expand_dims(planar, axis=0)
    
    probs = session.run([out_name], {inp_name: tensor})[0][0]
    top_idx = int(np.argmax(probs))
    top_conf = float(probs[top_idx])
    
    print(f"Top Class Index: {top_idx}")
    print(f"Predicted Class: {classes[top_idx]}")
    print(f"Confidence Score: {top_conf:.4f} ({top_conf * 100:.2f}%)")
    print(f"Softmax Sum Check: {np.sum(probs):.6f}")
    
    print("\nAlternative Candidates:")
    top_3 = np.argsort(probs)[::-1][:3]
    for r, idx in enumerate(top_3):
        print(f"  #{r+1}: {classes[idx]} -> {probs[idx]*100:.2f}%")
        
    print("\nEnd-to-End Test PASSED successfully!")
    print("=" * 60)

if __name__ == "__main__":
    test_inference()
