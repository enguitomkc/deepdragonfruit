import * as ImageManipulator from 'expo-image-manipulator';

const TARGET_SIZE = 224; // Match model input dimensions
const COMPRESSION_QUALITY = 0.8;

export interface ProcessedImage {
  uri: string;
  width: number;
  height: number;
  base64?: string;
}

/**
 * Resize and compress an image for ML inference.
 * Target: 224x224 JPEG at 80% quality.
 */
export async function preprocessForInference(imageUri: string): Promise<ProcessedImage> {
  const result = await ImageManipulator.manipulateAsync(
    imageUri,
    [
      {
        resize: {
          width: TARGET_SIZE,
          height: TARGET_SIZE,
        },
      },
    ],
    {
      compress: COMPRESSION_QUALITY,
      format: ImageManipulator.SaveFormat.JPEG,
      base64: true,
    }
  );

  return {
    uri: result.uri,
    width: result.width,
    height: result.height,
    base64: result.base64,
  };
}

/**
 * Compress an image for thumbnail display (smaller file, retains aspect ratio).
 */
export async function createThumbnail(imageUri: string, size = 200): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    imageUri,
    [{ resize: { width: size } }],
    {
      compress: 0.7,
      format: ImageManipulator.SaveFormat.JPEG,
    }
  );
  return result.uri;
}

/**
 * Generate a unique scan ID.
 */
export function generateScanId(): string {
  return `scan_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
