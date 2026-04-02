export interface LearnArticle {
  id: string;
  title: string;
  subtitle: string;
  category: LearnCategory;
  readingTime: number; // minutes
  content: string;
  imageKey: string;
}

export type LearnCategory =
  | 'disease-guide'
  | 'prevention'
  | 'treatment'
  | 'growing-tips'
  | 'harvesting';

export const LEARN_CATEGORIES: Record<LearnCategory, { label: string; color: string }> = {
  'disease-guide': { label: 'Disease Guide', color: '#7b003a' },
  'prevention': { label: 'Prevention', color: '#3b6934' },
  'treatment': { label: 'Treatment', color: '#9e1b51' },
  'growing-tips': { label: 'Growing Tips', color: '#3b6934' },
  'harvesting': { label: 'Harvesting', color: '#3b6934' },
};

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    id: 'anthracnose-guide',
    title: 'Understanding Anthracnose',
    subtitle: 'The most common dragon fruit fungal disease and how to fight it',
    category: 'disease-guide',
    readingTime: 5,
    content: `## What is Anthracnose?

Anthracnose is a fungal disease caused by *Colletotrichum gloeosporioides*, one of the most prevalent pathogens affecting dragon fruit plantations worldwide.

## How It Spreads

The fungus thrives in warm, humid conditions (25–30°C with >80% humidity). Spores spread via:
- Water splash during rain or irrigation
- Wind-borne transmission
- Contaminated tools and equipment
- Infected plant material

## Early Warning Signs

Catch it early by looking for:
1. **Small, water-soaked spots** on stems (2–5mm)
2. **Sunken, dark lesions** that expand over time
3. **Orange spore masses** appearing in moist weather
4. **Brown, shriveled fruit** spots near harvest

## Treatment Protocol

1. Remove and destroy infected plant parts immediately
2. Apply copper-based fungicide (copper oxychloride at 0.3%)
3. Improve air circulation by pruning dense growth
4. Avoid overhead irrigation — use drip systems
5. Apply preventive sprays every 2 weeks during rainy season`,
    imageKey: 'anthracnose',
  },
  {
    id: 'prevention-guide',
    title: 'Disease Prevention Fundamentals',
    subtitle: 'Proactive practices that protect your entire harvest',
    category: 'prevention',
    readingTime: 4,
    content: `## Prevention is Better Than Cure

For dragon fruit farmers, establishing a prevention routine is the single most impactful investment you can make.

## The Prevention Checklist

### Sanitation
- Clean and sterilize pruning tools between plants
- Remove fallen plant debris regularly
- Disinfect trellises and supports annually

### Irrigation Management
- Use drip irrigation over overhead sprinklers
- Water early morning to allow foliage to dry
- Avoid waterlogging — ensure adequate drainage

### Nutrition Balance
- Maintain balanced fertilization (avoid excess nitrogen)
- Apply silicon fertilizers to strengthen cell walls
- Use organic matter to improve soil structure

### Monitoring Schedule
- Walk your plantation weekly during growing season
- Check new growth and fruit for early symptoms
- Keep a spray log for tracking disease pressure`,
    imageKey: 'prevention',
  },
  {
    id: 'stem-canker-guide',
    title: 'Stem Canker: Identification & Control',
    subtitle: 'Protect your dragon fruit stems from this destructive pathogen',
    category: 'disease-guide',
    readingTime: 4,
    content: `## What is Stem Canker?

Stem canker in dragon fruit is caused by several fungal pathogens including *Neoscytalidium dimidiatum* and *Fusarium* species. It is particularly destructive during the dry-to-wet season transition.

## Recognizing Stem Canker

- **Sunken, discolored areas** on green stems
- Lesions may appear **yellow, orange, or brown**
- Advanced infections show **dry, shriveled** tissue
- Black fruiting bodies (pycnidia) visible under magnification

## Risk Factors

- Physical injuries from insects or farm operations
- Stressed plants (drought, nutrient deficiency)
- High humidity combined with temperature stress
- Dense planting without adequate ventilation

## Management Strategy

1. Prune infected stems 10–15cm below visible lesion
2. Seal cuts with wound sealant or copper paste
3. Apply systemic fungicide (tebuconazole or propiconazole)
4. Improve plantation aeration through spacing
5. Avoid mechanical damage during farm operations`,
    imageKey: 'stem_canker',
  },
  {
    id: 'optimal-growing',
    title: 'Optimal Growing Conditions',
    subtitle: 'Environmental factors that keep dragon fruit thriving',
    category: 'growing-tips',
    readingTime: 3,
    content: `## Climate Requirements

Dragon fruit (*Hylocereus* species) is a tropical cactus that thrives in:
- **Temperature:** 20–38°C (optimal 25–35°C)
- **Rainfall:** 400–800mm/year with dry periods
- **Humidity:** 60–80% (higher promotes disease)
- **Altitude:** Below 1,500m

## Soil Preferences

- Well-draining sandy loam or loamy soil
- pH between 6.0 and 7.0
- High organic matter content
- Good aeration — the plant cannot tolerate waterlogging

## Sunlight

Dragon fruit needs **full sun** (minimum 6 hours direct sunlight daily). Shade reduces flowering and fruit production.

## Trellising

Use concrete or wooden posts (3–5m spacing) with a circular "tire" support at the top. Proper trellising improves airflow, reducing disease pressure significantly.`,
    imageKey: 'growing',
  },
  {
    id: 'harvest-guide',
    title: 'Harvesting at Peak Quality',
    subtitle: 'Know exactly when and how to harvest for best results',
    category: 'harvesting',
    readingTime: 3,
    content: `## When to Harvest

Dragon fruit is ready to harvest **3–4 days after color change** from green to red/yellow. Key indicators:

- **Skin color:** Fully turned red/yellow with minimal green
- **Wings:** Beginning to wilt and brown at tips  
- **Feel:** Slight give when gentle pressure is applied
- **Days from flowering:** 27–35 days (varies by variety)

## Harvesting Technique

1. Use clean, sharp scissors or pruning shears
2. Cut stem 1–2cm above the fruit
3. Handle fruit gently — dragon fruit bruises easily
4. Harvest in the cool of early morning

## Post-Harvest Handling

- Store at 10–12°C with 85–90% relative humidity
- Shelf life: 1–2 weeks refrigerated
- Do not wash until ready to consume
- Inspect for disease signs before packing`,
    imageKey: 'harvest',
  },
];
