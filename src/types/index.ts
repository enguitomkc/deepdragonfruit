export interface DetectionContext {
  disease: string;
  confidence: number;
  symptoms: string[];
}

export interface ClassificationResult {
  disease: string;
  confidence: number;
  allProbabilities: Record<string, number>;
  isHealthy: boolean;
}

export interface ScanRecord {
  id: string;
  /** Thumbnail URI used for lists / recent scans. */
  imageUri: string;
  /** Full-resolution URI for the results screen (not persisted). */
  fullImageUri?: string;
  result: ClassificationResult;
  timestamp: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}

export type DiseaseStatus = 'healthy' | 'diseased' | 'unknown';

export type ConfidenceLevel = 'strong' | 'moderate' | 'low';

export function getConfidenceLevel(confidence: number): ConfidenceLevel {
  if (confidence >= 0.85) return 'strong';
  if (confidence >= 0.65) return 'moderate';
  return 'low';
}

export function getConfidenceLabel(level: ConfidenceLevel): string {
  switch (level) {
    case 'strong': return 'Strong Match';
    case 'moderate': return 'Moderate Match';
    case 'low': return 'Low Confidence';
  }
}
