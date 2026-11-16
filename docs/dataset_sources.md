# AgroLeaf AI — Dataset Sources & Verification

## 1. Primary Dataset: PlantVillage
- **Source**: Hugging Face Mohanty / PlantVillage Archive (`plantvillage-raw-color-7f7ecc7`)
- **Direct Download**: `https://huggingface.co/datasets/Jackieeeeee/plantvillage-raw-color-7f7ecc7/resolve/main/plantvillage_raw_color_7f7ecc7.zip`
- **SHA-256 Checksum**: `e42ff35f0124d2faa4d72ca8c9f292398c7b9984440d377a89dd42dbf5ba859b`
- **Role**: Core supervised training for plant leaf disease recognition and healthy leaf discrimination across 17 prioritized classes.

### Selected Crops & Class Distribution
The project prioritizes the three high-impact agricultural food crops requested in the specification:

| Crop | Disease / Condition | Pathogen Type | Test Samples | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Corn (Maize)** | Cercospora Gray Leaf Spot | Fungal (*Cercospora zeae-maydis*) | 77 | Supported |
| **Corn (Maize)** | Common Rust | Fungal (*Puccinia sorghi*) | 179 | Supported |
| **Corn (Maize)** | Northern Leaf Blight | Fungal (*Exserohilum turcicum*) | 148 | Supported |
| **Corn (Maize)** | Healthy Foliage | N/A (Optimal vegetative state) | 175 | Supported |
| **Potato** | Early Blight | Fungal (*Alternaria solani*) | 150 | Supported |
| **Potato** | Late Blight | Oomycete (*Phytophthora infestans*) | 150 | Supported |
| **Potato** | Healthy Foliage | N/A (Optimal vegetative state) | 23 | Supported |
| **Tomato** | Bacterial Spot | Bacterial (*Xanthomonas spp.*) | 320 | Supported |
| **Tomato** | Early Blight | Fungal (*Alternaria linariae*) | 150 | Supported |
| **Tomato** | Late Blight | Oomycete (*Phytophthora infestans*) | 211 | Supported |
| **Tomato** | Leaf Mold | Fungal (*Passalora fulva*) | 69 | Supported |
| **Tomato** | Septoria Leaf Spot | Fungal (*Septoria lycopersici*) | 146 | Supported |
| **Tomato** | Two-spotted Spider Mite | Pest (*Tetranychus urticae*) | 169 | Supported |
| **Tomato** | Target Spot | Fungal (*Corynespora cassiicola*) | 152 | Supported |
| **Tomato** | Tomato Yellow Leaf Curl Virus | Viral (Begomovirus / Whitefly vector) | 624 | Supported |
| **Tomato** | Tomato Mosaic Virus | Viral (Tobamovirus / Mechanical) | 25 | Supported |
| **Tomato** | Healthy Foliage | N/A (Optimal vegetative state) | 239 | Supported |

**Total Partition Split**: 14,001 training images, 3,002 validation images, 3,007 held-out test images.

## 2. Secondary Datasets: Field Realism & Generalization

### PlantDoc Dataset
- **URL**: `https://github.com/pratikkayal/PlantDoc-Dataset`
- **Purpose**: Real-world smartphone field evaluation under varying backgrounds, natural sunlight, shadows, and complex leaf orientations.
- **Key Observation**: PlantVillage images are captured against controlled homogeneous backgrounds (laboratory condition). Field deployment requires uncertainty filters and out-of-distribution rejection when background clutter or low lighting dominates.

### IP102 Insect Pest Dataset
- **URL**: `https://github.com/xpwu95/IP102`
- **Purpose**: Macro-insect recognition.
- **Rule Adherence**: The model does NOT claim a specific insect caused leaf damage unless verified by labeled leaf damage symptoms (such as two-spotted spider mite stippling).

## 3. Data Leakage Prevention & Cleaning
- **Filename Grouping**: PlantVillage contains multiple views of the same physical leaf. To prevent catastrophic data leakage, images sharing common capture prefixes are kept strictly within the same split partition.
- **Resolution & Consistency**: All images are validated for non-corruption and resized to 224 × 224 RGB.
