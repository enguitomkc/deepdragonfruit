export interface DiseaseInfo {
  id: string;
  name: string;
  displayName: string;
  isHealthy: boolean;
  description: string;
  symptoms: string[];
  severity: 'none' | 'mild' | 'moderate' | 'severe';
  severityLabel: string;
  color: string;
}

export const DISEASE_REGISTRY: Record<string, DiseaseInfo> = {
  healthy: {
    id: 'healthy',
    name: 'healthy',
    displayName: 'Healthy Plant',
    isHealthy: true,
    description: 'Your dragon fruit plant appears healthy with no visible signs of disease. Continue your regular care routine to maintain optimal plant health.',
    symptoms: [],
    severity: 'none',
    severityLabel: 'No Disease Detected',
    color: '#3b6934',
  },
  anthracnose: {
    id: 'anthracnose',
    name: 'anthracnose',
    displayName: 'Anthracnose',
    isHealthy: false,
    description: 'Anthracnose is a fungal disease caused by Colletotrichum species. It thrives in warm, humid conditions and can spread rapidly through water splashing.',
    symptoms: [
      'Dark, sunken lesions on stems and fruit',
      'Water-soaked spots that turn brown',
      'Orange or salmon-colored spore masses in wet weather',
      'Premature fruit drop',
    ],
    severity: 'severe',
    severityLabel: 'Infection Active',
    color: '#ba1a1a',
  },
  stem_canker: {
    id: 'stem_canker',
    name: 'stem_canker',
    displayName: 'Stem Canker',
    isHealthy: false,
    description: 'Stem canker is caused by fungal pathogens that infect the cactus-like stems of dragon fruit. It can girdle and kill affected stems if left untreated.',
    symptoms: [
      'Brown to black sunken areas on stems',
      'Yellowing and wilting of affected branches',
      'Soft, watery rot at infection sites',
      'White fungal growth in humid conditions',
    ],
    severity: 'moderate',
    severityLabel: 'Moderate Infection',
    color: '#7b003a',
  },
  root_rot: {
    id: 'root_rot',
    name: 'root_rot',
    displayName: 'Root Rot',
    isHealthy: false,
    description: 'Root rot is typically caused by Phytophthora or Pythium species in waterlogged or poorly drained soils. Early detection is critical to saving the plant.',
    symptoms: [
      'Yellowing or browning of the entire plant',
      'Wilting despite adequate watering',
      'Soft, mushy roots with brown discoloration',
      'Foul odor from soil area',
    ],
    severity: 'severe',
    severityLabel: 'Critical – Immediate Action Needed',
    color: '#ba1a1a',
  },
  scale_insects: {
    id: 'scale_insects',
    name: 'scale_insects',
    displayName: 'Scale Insect Damage',
    isHealthy: false,
    description: 'Scale insects are pests that attach to plant surfaces and suck sap, weakening the plant and potentially transmitting disease.',
    symptoms: [
      'Small brown or white bumps on stems',
      'Sticky honeydew residue on plant surfaces',
      'Yellowing and stunted growth',
      'Black sooty mold on affected areas',
    ],
    severity: 'mild',
    severityLabel: 'Mild – Monitor Closely',
    color: '#7b6e00',
  },
};

export const UNKNOWN_DISEASE: DiseaseInfo = {
  id: 'unknown',
  name: 'unknown',
  displayName: 'Unknown Condition',
  isHealthy: false,
  description: 'The detected condition could not be confidently classified. Please consult an agricultural expert for a definitive diagnosis.',
  symptoms: ['Unusual discoloration', 'Abnormal growth patterns'],
  severity: 'mild',
  severityLabel: 'Needs Review',
  color: '#72786e',
};

export function getDiseaseInfo(diseaseKey: string): DiseaseInfo {
  const normalized = diseaseKey.toLowerCase().replace(/\s+/g, '_');
  return DISEASE_REGISTRY[normalized] ?? UNKNOWN_DISEASE;
}
