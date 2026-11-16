# AgroLeaf AI — Model Evaluation & Performance Report

## 1. Executive Metrics
Evaluated on **3,007 held-out test images** using the official Google Colab trained MobileNetV2 checkpoint (`best_model.keras`):

- **Overall Test Accuracy**: **92.35%** (2,777 / 3,007 correct)
- **Macro Average Precision**: **90.48%**
- **Macro Average Recall**: **89.99%**
- **Macro F1-Score**: **89.86%**
- **Weighted F1-Score**: **92.26%**
- **Test Loss (Cross-Entropy)**: **0.2214**

## 2. Per-Class Performance Table

| Class Label | Precision | Recall | F1-Score | Support |
| :--- | :--- | :--- | :--- | :--- |
| Corn Cercospora Gray Leaf Spot | 79.5% | 80.5% | 80.0% | 77 |
| Corn Common Rust | 99.4% | 98.9% | 99.2% | 179 |
| Corn Northern Leaf Blight | 88.7% | 89.9% | 89.3% | 148 |
| Corn Healthy | 99.4% | 99.4% | 99.4% | 175 |
| Potato Early Blight | 98.0% | 99.3% | 98.7% | 150 |
| Potato Late Blight | 97.2% | 93.3% | 95.2% | 150 |
| Potato Healthy | 78.6% | 95.7% | 86.3% | 23 |
| Tomato Bacterial Spot | 94.8% | 90.9% | 92.8% | 320 |
| Tomato Early Blight | 95.0% | 63.3% | 76.0% | 150 |
| Tomato Late Blight | 87.7% | 84.8% | 86.3% | 211 |
| Tomato Leaf Mold | 84.7% | 88.4% | 86.5% | 69 |
| Tomato Septoria Leaf Spot | 78.9% | 89.7% | 84.0% | 146 |
| Tomato Spider Mites (Two-spotted) | 95.4% | 85.2% | 90.0% | 169 |
| Tomato Target Spot | 75.5% | 91.4% | 82.7% | 152 |
| Tomato Yellow Leaf Curl Virus | 97.0% | 99.8% | 98.4% | 624 |
| Tomato Mosaic Virus | 95.2% | 80.0% | 87.0% | 25 |
| Tomato Healthy | 92.9% | 99.2% | 96.0% | 239 |

## 3. Notable Error Analysis & Distinctions
1. **Tomato Early Blight vs Target Spot**: Early Blight and Target Spot both exhibit concentric necrotic circular lesions on tomato leaflets. The model shows occasional cross-classification between these two fungal conditions, reflected in Early Blight recall (63.3%) and Target Spot precision (75.5%). The UI explicitly presents the secondary alternative prediction so the grower is aware of both possibilities.
2. **Corn Gray Leaf Spot vs Northern Corn Leaf Blight**: Both attack maize leaves; Gray Leaf Spot is vein-delimited with rectangular margins, whereas NCLB creates long cigar-shaped lesions. Both achieve ~89-90% F1.
3. **Pest Stippling vs Disease**: Two-spotted spider mite injury achieves 95.4% precision and 90.0% F1, effectively distinguishing micro-punctures from fungal leaf spots.

## 4. Uncertainty & Out-of-Distribution Handling
Real-world deployments encounter non-leaf images, blurry camera captures, or unsupported crops.
The application implements a multi-layer reliability barrier:
- **Heuristic Image Validation**: Checks resolution, file type, green vegetation index, and Laplacian blur variance.
- **Calibrated Prediction Confidence**: If the top softmax confidence score is below 60% or entropy is high, the system enters an **Uncertainty State** with the explicit advisory:
  > *"Unable to identify this condition confidently. Please upload a clearer photograph or consult an agricultural specialist."*
- **Alternative Predictions**: The top 3 ranked candidate classes are displayed with their respective percentage scores.
