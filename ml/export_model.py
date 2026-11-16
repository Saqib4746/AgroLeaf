#!/usr/bin/env python3
"""
AgroLeaf AI - Model Export & Conversion Tool
Converts trained Keras MobileNetV2 model into an optimized, self-contained ONNX model
for high-performance in-browser WebAssembly execution (onnxruntime-web) and Python backend inference.
"""

import os
import json
import zipfile
import io
import shutil
import numpy as np
import h5py
import torch
import torch.nn as nn
import torchvision.models as models
import onnx
import onnxruntime as ort

class AgroLeafMobileNetV2(nn.Module):
    """
    AgroLeaf MobileNetV2 Architecture with embedded preprocessing:
    - Input: [B, 3, 224, 224] RGB float32 in [0, 255] range
    - Preprocessing: (x / 127.5) - 1.0 (MobileNetV2 [-1, 1] normalization)
    - Feature Extractor: MobileNetV2 backbone (inverted residual bottlenecks)
    - Head: GlobalAveragePooling2D -> Dropout(0.2) -> Linear(1280, 17) -> Softmax
    """
    def __init__(self, num_classes=17):
        super().__init__()
        base = models.mobilenet_v2()
        self.features = base.features
        self.classifier = nn.Sequential(
            nn.Dropout(p=0.2),
            nn.Linear(1280, num_classes)
        )
        self.softmax = nn.Softmax(dim=1)
        
    def forward(self, x):
        # Embedded normalization matching Keras preprocessing
        x = (x / 127.5) - 1.0
        x = self.features(x)
        x = nn.functional.adaptive_avg_pool2d(x, (1, 1))
        x = torch.flatten(x, 1)
        # Direct linear projection without dropout during evaluation
        x = self.classifier[1](x)
        return self.softmax(x)

def convert_keras_to_onnx(keras_path: str, output_onnx_path: str):
    print(f"Loading Keras weights from {keras_path}...")
    z = zipfile.ZipFile(keras_path)
    f = h5py.File(io.BytesIO(z.read('model.weights.h5')), 'r')
    
    fn_layers = f['layers']['functional']['layers']
    dense_vars = f['layers']['dense']['vars']
    
    model = AgroLeafMobileNetV2(num_classes=17)
    model.eval()

    def get_conv(idx):
        key = 'conv2d' if idx == 0 else f'conv2d_{idx}'
        w = np.array(fn_layers[key]['vars']['0'])  # (kH, kW, in, out)
        return torch.tensor(w.transpose(3, 2, 0, 1), dtype=torch.float32)

    def get_dw(idx):
        key = 'depthwise_conv2d' if idx == 0 else f'depthwise_conv2d_{idx}'
        w = np.array(fn_layers[key]['vars']['0'])  # (kH, kW, in, 1)
        return torch.tensor(w.transpose(2, 3, 0, 1), dtype=torch.float32)

    def set_bn(bn_module, idx):
        key = 'batch_normalization' if idx == 0 else f'batch_normalization_{idx}'
        gamma = np.array(fn_layers[key]['vars']['0'])
        beta = np.array(fn_layers[key]['vars']['1'])
        mean = np.array(fn_layers[key]['vars']['2'])
        var = np.array(fn_layers[key]['vars']['3'])
        bn_module.weight.data.copy_(torch.tensor(gamma, dtype=torch.float32))
        bn_module.bias.data.copy_(torch.tensor(beta, dtype=torch.float32))
        bn_module.running_mean.data.copy_(torch.tensor(mean, dtype=torch.float32))
        bn_module.running_var.data.copy_(torch.tensor(var, dtype=torch.float32))

    # Transfer Conv1 & BN
    model.features[0][0].weight.data.copy_(get_conv(0))
    set_bn(model.features[0][1], 0)

    # Transfer features[1]: expanded_conv
    model.features[1].conv[0][0].weight.data.copy_(get_dw(0))
    set_bn(model.features[1].conv[0][1], 1)
    model.features[1].conv[1].weight.data.copy_(get_conv(1))
    set_bn(model.features[1].conv[2], 2)

    conv_idx = 2
    dw_idx = 1
    bn_idx = 3

    # Transfer 16 inverted residual blocks (features[2] .. features[17])
    for block_i in range(2, 18):
        # 1. Expand Conv + BN
        model.features[block_i].conv[0][0].weight.data.copy_(get_conv(conv_idx))
        set_bn(model.features[block_i].conv[0][1], bn_idx)
        conv_idx += 1
        bn_idx += 1
        
        # 2. Depthwise Conv + BN
        model.features[block_i].conv[1][0].weight.data.copy_(get_dw(dw_idx))
        set_bn(model.features[block_i].conv[1][1], bn_idx)
        dw_idx += 1
        bn_idx += 1
        
        # 3. Project Conv + BN
        model.features[block_i].conv[2].weight.data.copy_(get_conv(conv_idx))
        conv_idx += 1
        set_bn(model.features[block_i].conv[3], bn_idx)
        bn_idx += 1

    # Transfer features[18]: Conv_1 & Conv_1_bn
    model.features[18][0].weight.data.copy_(get_conv(34))
    set_bn(model.features[18][1], 51)

    # Transfer Dense Classification Head
    dense_w = np.array(dense_vars['0'])  # (1280, 17)
    dense_b = np.array(dense_vars['1'])  # (17,)
    model.classifier[1].weight.data.copy_(torch.tensor(dense_w.T, dtype=torch.float32))
    model.classifier[1].bias.data.copy_(torch.tensor(dense_b, dtype=torch.float32))

    print(f"Weight transfer complete! Checked 35 Conv, 17 Depthwise, 52 BN, 1 Dense layers.")

    # Export to ONNX
    dummy_input = torch.randn(1, 3, 224, 224, dtype=torch.float32)
    temp_onnx = output_onnx_path + ".temp"
    
    torch.onnx.export(
        model,
        dummy_input,
        temp_onnx,
        input_names=['input'],
        output_names=['probabilities'],
        dynamic_axes={'input': {0: 'batch_size'}, 'probabilities': {0: 'batch_size'}},
        opset_version=18
    )

    # Save as self-contained single ONNX model (no external data file)
    onnx_model = onnx.load(temp_onnx, load_external_data=True)
    onnx.save(onnx_model, output_onnx_path)
    
    # Cleanup temp
    if os.path.exists(temp_onnx):
        os.remove(temp_onnx)
    temp_data = temp_onnx + ".data"
    if os.path.exists(temp_data):
        os.remove(temp_data)

    print(f"Self-contained ONNX model written to {output_onnx_path} ({os.path.getsize(output_onnx_path)} bytes)")

    # Verify with onnxruntime
    session = ort.InferenceSession(output_onnx_path)
    inp_name = session.get_inputs()[0].name
    test_arr = np.random.uniform(0, 255, (1, 3, 224, 224)).astype(np.float32)
    output = session.run(None, {inp_name: test_arr})[0]
    print(f"ONNX Runtime verification passed! Output shape: {output.shape}, Sum: {np.sum(output):.6f}")

if __name__ == "__main__":
    keras_model_file = os.path.join("model_artifacts", "best_model.keras")
    target_onnx = os.path.join("model_artifacts", "agroleaf_mobilenetv2.onnx")
    convert_keras_to_onnx(keras_model_file, target_onnx)
