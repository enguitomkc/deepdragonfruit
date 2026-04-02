/**
 * ML Service — TFLite on-device inference.
 *
 * This service will be wired to react-native-tflite once the Dev Client build
 * is set up. For now it exposes the interface and a mock fallback so other
 * screens can be built and tested without the native module.
 */
import type { ClassificationResult } from '@/types';

// Label order must match the model's output tensor
export const MODEL_LABELS = [
  'healthy',
  'anthracnose',
  'stem_canker',
  'root_rot',
  'scale_insects',
];

const MODEL_INPUT_SIZE = 224; // pixels (standard MobileNet input)

let isModelLoaded = false;

export async function loadModel(): Promise<void> {
  if (isModelLoaded) return;
  try {
    // react-native-tflite model loading will be added here when Dev Client is set up
    // const { Tflite } = await import('react-native-tflite');
    // await Tflite.loadModel({ model: 'model.tflite', labels: 'labels.txt' });
    isModelLoaded = true;
  } catch (err) {
    console.warn('[MLService] Model load skipped (native module not available):', err);
    isModelLoaded = false;
  }
}

export async function classifyImage(imageUri: string): Promise<ClassificationResult> {
  if (!isModelLoaded) {
    return getMockResult();
  }

  try {
    // TFLite inference will be wired here
    // const results = await Tflite.runModelOnImage({ path: imageUri, ... });
    return getMockResult();
  } catch (err) {
    console.error('[MLService] Inference error:', err);
    throw new Error('Classification failed. Please try again.');
  }
}

function getMockResult(): ClassificationResult {
  const mockProbs: Record<string, number> = {
    healthy: 0.05,
    anthracnose: 0.87,
    stem_canker: 0.04,
    root_rot: 0.02,
    scale_insects: 0.02,
  };

  const topLabel = Object.entries(mockProbs).sort(([, a], [, b]) => b - a)[0][0];
  const topConf = mockProbs[topLabel];

  return {
    disease: topLabel,
    confidence: topConf,
    allProbabilities: mockProbs,
    isHealthy: topLabel === 'healthy',
  };
}

export function getModelInputSize(): number {
  return MODEL_INPUT_SIZE;
}
