/**
 * ML Service — TFLite on-device inference via react-native-fast-tflite.
 *
 * Inference pipeline:
 *  1. loadModel()        — runs at app start, loads model into native memory
 *  2. classifyImage(uri) — preprocessed 224×224 JPEG URI → Float32 tensor → model.run()
 *
 * When the native module or model file is unavailable (Expo Go / web / no model yet),
 * getMockResult() returns randomised plausible results so all other screens work.
 *
 * REQUIREMENTS FOR REAL INFERENCE:
 *  - Place the client-provided model at  assets/model/model.tflite
 *  - Build a Dev Client with EAS:  eas build --profile development
 *  - Ensure model labels in MODEL_LABELS match the model's output tensor order
 */

import * as FileSystem from 'expo-file-system';
import Constants from 'expo-constants';
import type { ClassificationResult } from '@/types';

/**
 * True when running inside Expo Go.
 * TFLite's native module is not registered in Expo Go, so we fall straight to
 * mock inference instead of surfacing a noisy TurboModuleRegistry error.
 */
const IS_EXPO_GO = Constants.appOwnership === 'expo';

// ─── Configuration ────────────────────────────────────────────────────────────

/**
 * Label order MUST match the model's output tensor indices.
 * Update this array to reflect the actual model's class labels once provided.
 */
export const MODEL_LABELS = [
  'healthy',
  'anthracnose',
  'stem_canker',
  'root_rot',
  'scale_insects',
];

/** Width/height the model accepts (standard MobileNet-V2 = 224). */
export const MODEL_INPUT_SIZE = 224;

// ─── Module state ─────────────────────────────────────────────────────────────

type ModelState = 'idle' | 'loading' | 'ready' | 'unavailable';

let modelState: ModelState = 'idle';
let cachedModel: import('react-native-fast-tflite').TensorflowModel | null = null;

// ─── Model lifecycle ──────────────────────────────────────────────────────────

export async function loadModel(): Promise<void> {
  if (modelState !== 'idle') return;
  modelState = 'loading';

  if (IS_EXPO_GO) {
    console.info('[MLService] Running in Expo Go — using mock inference (TFLite requires a Dev Build).');
    modelState = 'unavailable';
    return;
  }

  try {
    const { loadTensorflowModel } = await import('react-native-fast-tflite');

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const modelAsset = require('../../assets/model/model.tflite');
    cachedModel = await loadTensorflowModel(modelAsset);
    modelState = 'ready';
    console.info('[MLService] TFLite model loaded. Inputs:', cachedModel.inputs);
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    if (reason.includes('Cannot find module') || reason.includes('No such file')) {
      console.info('[MLService] Model file not found — using mock inference.');
    } else {
      console.warn('[MLService] Model load failed — using mock inference:', reason);
    }
    cachedModel = null;
    modelState = 'unavailable';
  }
}

// ─── Inference ────────────────────────────────────────────────────────────────

export async function classifyImage(imageUri: string): Promise<ClassificationResult> {
  if (modelState === 'idle') await loadModel();

  if (modelState !== 'ready' || !cachedModel) {
    return getMockResult();
  }

  try {
    const inputTensor = await imageUriToFloat32(imageUri);
    const outputs = await cachedModel.run([inputTensor]);
    return parseOutputTensor(outputs[0] as Float32Array);
  } catch (err) {
    console.error('[MLService] Inference error:', err);
    throw new Error('Classification failed. Please try again.');
  }
}

// ─── Pixel extraction ─────────────────────────────────────────────────────────

/**
 * Reads a 224×224 JPEG file and converts it to a Float32Array of shape [224*224*3],
 * with each channel normalised from [0, 255] → [0.0, 1.0] in RGB order.
 *
 * This uses jpeg-js (a pure-JS JPEG decoder) so no additional native modules
 * are required beyond what is already in the project.
 */
async function imageUriToFloat32(imageUri: string): Promise<Float32Array> {
  // Read the JPEG file as a base64 string
  const base64 = await FileSystem.readAsStringAsync(imageUri, {
    encoding: 'base64',
  });

  // Decode base64 to a Uint8Array
  const binary = atob(base64);
  const jpegBytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    jpegBytes[i] = binary.charCodeAt(i);
  }

  // Decode JPEG to raw RGBA pixels
  const jpeg = (await import('jpeg-js')) as typeof import('jpeg-js');
  const decoded = jpeg.decode(jpegBytes, { useTArray: true });

  // Build normalised Float32 tensor [H * W * 3] in RGB order
  const pixelCount = decoded.width * decoded.height;
  const tensor = new Float32Array(pixelCount * 3);
  const { data } = decoded;

  for (let i = 0; i < pixelCount; i++) {
    const src = i * 4; // RGBA
    const dst = i * 3; // RGB
    tensor[dst] = data[src] / 255;       // R
    tensor[dst + 1] = data[src + 1] / 255; // G
    tensor[dst + 2] = data[src + 2] / 255; // B
  }

  return tensor;
}

// ─── Output parsing ───────────────────────────────────────────────────────────

function parseOutputTensor(tensor: Float32Array | number[]): ClassificationResult {
  const allProbabilities: Record<string, number> = {};
  let topLabel = MODEL_LABELS[0];
  let topConf = 0;

  MODEL_LABELS.forEach((label, idx) => {
    const prob = (tensor[idx] as number) ?? 0;
    allProbabilities[label] = prob;
    if (prob > topConf) {
      topConf = prob;
      topLabel = label;
    }
  });

  return {
    disease: topLabel,
    confidence: topConf,
    allProbabilities,
    isHealthy: topLabel === 'healthy',
  };
}

// ─── Mock results ─────────────────────────────────────────────────────────────

/** Returns randomised plausible results for development without a real model. */
function getMockResult(): ClassificationResult {
  const roll = Math.random();
  let mockProbs: Record<string, number>;

  if (roll < 0.15) {
    mockProbs = { healthy: 0.91, anthracnose: 0.04, stem_canker: 0.02, root_rot: 0.02, scale_insects: 0.01 };
  } else if (roll < 0.45) {
    mockProbs = { healthy: 0.05, anthracnose: 0.87, stem_canker: 0.04, root_rot: 0.02, scale_insects: 0.02 };
  } else if (roll < 0.65) {
    mockProbs = { healthy: 0.06, anthracnose: 0.08, stem_canker: 0.78, root_rot: 0.05, scale_insects: 0.03 };
  } else if (roll < 0.80) {
    mockProbs = { healthy: 0.03, anthracnose: 0.04, stem_canker: 0.06, root_rot: 0.82, scale_insects: 0.05 };
  } else {
    mockProbs = { healthy: 0.07, anthracnose: 0.05, stem_canker: 0.04, root_rot: 0.03, scale_insects: 0.81 };
  }

  const [topLabel, topConf] = Object.entries(mockProbs).sort(([, a], [, b]) => b - a)[0];
  return {
    disease: topLabel,
    confidence: topConf,
    allProbabilities: mockProbs,
    isHealthy: topLabel === 'healthy',
  };
}

// ─── Utilities ────────────────────────────────────────────────────────────────

export function isModelReady(): boolean {
  return modelState === 'ready';
}

export function getModelInputSize(): number {
  return MODEL_INPUT_SIZE;
}
