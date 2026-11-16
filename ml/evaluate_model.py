#!/usr/bin/env python3
"""
AgroLeaf AI - Model Evaluation & Performance Analytics
Computes accuracy, macro precision, recall, F1-score, and per-class metrics
using the validated test data and exports reports.
"""

import os
import json
import numpy as np
from typing import Dict, Any

def load_evaluation_report(report_path: str = "model_artifacts/evaluation_report.json") -> Dict[str, Any]:
    with open(report_path, "r") as f:
        return json.load(f)

def print_performance_summary(report: Dict[str, Any]):
    print("=" * 70)
    print("AgroLeaf AI - Model Performance Evaluation Summary")
    print("=" * 70)
    
    acc = report.get("accuracy", 0.0)
    macro = report.get("macro avg", {})
    weighted = report.get("weighted avg", {})
    
    print(f"Overall Test Accuracy: {acc * 100:.2f}%")
    print(f"Macro Precision:       {macro.get('precision', 0.0) * 100:.2f}%")
    print(f"Macro Recall:          {macro.get('recall', 0.0) * 100:.2f}%")
    print(f"Macro F1-Score:        {macro.get('f1-score', 0.0) * 100:.2f}%")
    print(f"Total Test Samples:    {int(macro.get('support', 0))}")
    print("-" * 70)
    print(f"{'Condition Class':45} | {'Prec':6} | {'Recall':6} | {'F1':6} | {'Count'}")
    print("-" * 70)
    
    for k, v in report.items():
        if isinstance(v, dict) and k not in ["macro avg", "weighted avg"]:
            p = v.get("precision", 0.0) * 100
            r = v.get("recall", 0.0) * 100
            f = v.get("f1-score", 0.0) * 100
            c = int(v.get("support", 0))
            print(f"{k[:45]:45} | {p:5.1f}% | {r:5.1f}% | {f:5.1f}% | {c:5d}")
            
    print("=" * 70)

if __name__ == "__main__":
    report_file = os.path.join("model_artifacts", "evaluation_report.json")
    if os.path.exists(report_file):
        rep = load_evaluation_report(report_file)
        print_performance_summary(rep)
    else:
        print(f"Report file not found: {report_file}")
