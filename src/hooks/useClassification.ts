import { useState, useCallback } from 'react';
import { classifyImage } from '@/services/ml';
import { preprocessForInference, generateScanId, createThumbnail } from '@/utils/image';
import { useScanStore } from '@/store/useScanStore';
import type { ScanRecord, ClassificationResult } from '@/types';

interface ClassificationState {
  isLoading: boolean;
  error: string | null;
  result: ClassificationResult | null;
}

export function useClassification() {
  const addScan = useScanStore((s) => s.addScan);

  const [state, setState] = useState<ClassificationState>({
    isLoading: false,
    error: null,
    result: null,
  });

  const classify = useCallback(
    async (imageUri: string): Promise<ScanRecord | null> => {
      setState({ isLoading: true, error: null, result: null });

      try {
        // Run preprocessing and thumbnail creation in parallel
        const [processed, thumbnailUri] = await Promise.all([
          preprocessForInference(imageUri),
          createThumbnail(imageUri),
        ]);

        const result = await classifyImage(processed.uri);

        const scan: ScanRecord = {
          id: generateScanId(),
          imageUri: thumbnailUri,
          fullImageUri: imageUri,
          result,
          timestamp: Date.now(),
        };

        await addScan(scan);
        setState({ isLoading: false, error: null, result });
        return scan;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Classification failed';
        setState({ isLoading: false, error: message, result: null });
        return null;
      }
    },
    [addScan]
  );

  return { ...state, classify };
}
