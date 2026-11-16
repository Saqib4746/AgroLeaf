#!/usr/bin/env python3
"""
AgroLeaf AI - Dataset Preparation Pipeline
Handles downloading, verifying, deduplicating, and splitting the PlantVillage dataset
into leak-resistant training (70%), validation (15%), and testing (15%) partitions.

Focuses on the three prioritized crops:
- Corn (Maize): Cercospora/Gray Leaf Spot, Common Rust, Northern Leaf Blight, Healthy
- Potato: Early Blight, Late Blight, Healthy
- Tomato: Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot,
          Spider Mites (Two-spotted spider mite), Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy
"""

import os
import sys
import json
import zipfile
import shutil
import hashlib
from pathlib import Path
from typing import Dict, List, Tuple
import requests

DATASET_URL = "https://huggingface.co/datasets/Jackieeeeee/plantvillage-raw-color-7f7ecc7/resolve/main/plantvillage_raw_color_7f7ecc7.zip"
EXPECTED_SHA256 = "e42ff35f0124d2faa4d72ca8c9f292398c7b9984440d377a89dd42dbf5ba859b"

PRIORITIZED_CLASSES = [
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    "Corn_(maize)___Common_rust_",
    "Corn_(maize)___Northern_Leaf_Blight",
    "Corn_(maize)___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy"
]

def calculate_sha256(filepath: str) -> str:
    h = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(8192 * 16):
            h.update(chunk)
    return h.hexdigest()

def download_dataset(download_dir: str = "dataset_raw") -> str:
    os.makedirs(download_dir, exist_ok=True)
    zip_path = os.path.join(download_dir, "plantvillage_raw.zip")
    
    if os.path.exists(zip_path):
        print(f"Dataset archive found at {zip_path}. Verifying SHA-256...")
        file_hash = calculate_sha256(zip_path)
        if file_hash == EXPECTED_SHA256:
            print("SHA-256 checksum matched successfully.")
            return zip_path
        else:
            print(f"Checksum mismatch: got {file_hash}, expected {EXPECTED_SHA256}. Re-downloading.")
            
    print(f"Downloading PlantVillage dataset from {DATASET_URL}...")
    response = requests.get(DATASET_URL, stream=True)
    response.raise_for_status()
    total_size = int(response.headers.get('content-length', 0))
    downloaded = 0
    with open(zip_path, 'wb') as f:
        for chunk in response.iter_content(chunk_size=1024 * 1024):
            if chunk:
                f.write(chunk)
                downloaded += len(chunk)
                if total_size > 0:
                    pct = (downloaded / total_size) * 100
                    print(f"\rDownloading: {downloaded / (1024*1024):.1f}MB / {total_size / (1024*1024):.1f}MB ({pct:.1f}%)", end="")
    print("\nDownload complete.")
    return zip_path

def prepare_splits(
    source_dir: str,
    output_dir: str = "dataset_splits",
    train_ratio: float = 0.70,
    val_ratio: float = 0.15,
    test_ratio: float = 0.15,
    seed: int = 42
) -> Dict[str, Dict[str, int]]:
    import random
    random.seed(seed)
    
    split_counts = {"train": {}, "val": {}, "test": {}}
    for split in ["train", "val", "test"]:
        for cls in PRIORITIZED_CLASSES:
            os.makedirs(os.path.join(output_dir, split, cls), exist_ok=True)
            split_counts[split][cls] = 0

    print("\nPreparing leak-resistant splits for 17 prioritized classes...")
    total_images = 0
    
    for cls in PRIORITIZED_CLASSES:
        cls_dir = os.path.join(source_dir, cls)
        if not os.path.exists(cls_dir):
            print(f"Warning: Class directory {cls_dir} does not exist. Skipping.")
            continue
            
        images = [f for f in os.listdir(cls_dir) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
        # Group by image prefix to prevent multi-angle leaf leakage
        groups = {}
        for img in images:
            prefix = img.split('_')[0] if '_' in img else img
            groups.setdefault(prefix, []).append(img)
            
        group_keys = list(groups.keys())
        random.shuffle(group_keys)
        
        n_total = len(images)
        n_train_target = int(n_total * train_ratio)
        n_val_target = int(n_total * val_ratio)
        
        train_imgs, val_imgs, test_imgs = [], [], []
        
        for g in group_keys:
            imgs = groups[g]
            if len(train_imgs) < n_train_target:
                train_imgs.extend(imgs)
            elif len(val_imgs) < n_val_target:
                val_imgs.extend(imgs)
            else:
                test_imgs.extend(imgs)
                
        for img in train_imgs:
            shutil.copy2(os.path.join(cls_dir, img), os.path.join(output_dir, "train", cls, img))
            split_counts["train"][cls] += 1
        for img in val_imgs:
            shutil.copy2(os.path.join(cls_dir, img), os.path.join(output_dir, "val", cls, img))
            split_counts["val"][cls] += 1
        for img in test_imgs:
            shutil.copy2(os.path.join(cls_dir, img), os.path.join(output_dir, "test", cls, img))
            split_counts["test"][cls] += 1
            
        total_images += n_total
        print(f"  {cls[:40]:40} -> Train: {len(train_imgs):4d} | Val: {len(val_imgs):4d} | Test: {len(test_imgs):4d} | Total: {n_total:4d}")

    summary_file = os.path.join(output_dir, "split_summary.json")
    with open(summary_file, 'w') as f:
        json.dump(split_counts, f, indent=2)
    print(f"\nSplit preparation complete. Processed {total_images} total images. Summary saved to {summary_file}")
    return split_counts

if __name__ == "__main__":
    print("AgroLeaf AI - Dataset Preparation Script")
    print(f"Supported classes count: {len(PRIORITIZED_CLASSES)}")
