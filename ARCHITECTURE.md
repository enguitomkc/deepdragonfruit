# DeepDragonFruit — System Architecture (Current App)

This document updates the paper-style **four-column** architecture to match the **implemented** Expo + React Native app. It replaces the original diagram’s **remote database layer** with the actual **on-device storage and bundled assets**.

## Changes vs the original Figure 5 diagram

| Original assumption | Current implementation |
| ------------------- | ---------------------- |
| Remote **Image Dataset** database | No server image store. Captured images live as **local file URIs** on the device; **recent scan metadata** is persisted in **AsyncStorage** (see `useScanStore`). |
| Remote **Disease Database** | **Static disease copy and metadata** in TypeScript (`constants/diseases.ts`) and Learn screens — not a queryable DB. |
| Remote **Trained CNN Model** store | **Bundled TFLite file** at `assets/model/model.tflite`, loaded at runtime by `react-native-fast-tflite` in `src/services/ml.ts`. |
| Processing on a server tier | **On-device** preprocessing (`src/utils/image.ts`) and **on-device** inference (`classifyImage` in `src/services/ml.ts`). |
| (Not in original figure) **AI chat** | Optional **LLM proxy** under `server/` (OpenAI SSE). The **in-app entrypoint to chat is currently removed** from the Results screen; chat route and components remain in the codebase for later use. |

## Figure — System architecture (current)

```mermaid
flowchart LR
  subgraph userLayer [User Layer]
    Farmer[Farmer]
  end

  subgraph appLayer [Application Layer]
    Capture[ImageCaptureModule]
    Upload[ImageUploadModule]
    UI[UserInterface]
  end

  subgraph procLayer [Processing Layer]
    Preprocess[ImagePreprocessing]
    CNN[CNNClassifier_TFLite]
    Confidence[ConfidenceScoring]
  end

  subgraph storageLayer [OnDevice Storage Layer]
    ModelAsset[BundledModel_tflite]
    ScanStore[LocalScanHistory_AsyncStorage]
    DiseaseStatic[StaticDiseaseContent]
  end

  subgraph optionalTier [Optional LLM Tier code present UI entry removed]
    ChatProxy[ChatProxy_server]
  end

  Farmer --> Capture
  Farmer --> Upload
  Farmer --> UI

  Capture --> Preprocess
  Upload --> Preprocess
  UI --> Preprocess

  Preprocess --> CNN
  CNN --> Confidence
  ModelAsset -.-> CNN
  Confidence --> ScanStore
  CNN -.labels.-> DiseaseStatic
```

The **Optional LLM Tier** (`server/`, `src/services/chat.ts`, `app/chat/[scanId].tsx`) is not shown with an incoming edge from the scan pipeline because the **Results screen no longer navigates to chat**; the proxy remains deployable for when the entrypoint is re-enabled.

### Layer-to-code mapping

| Layer | Responsibility | Primary locations |
| ----- | ---------------- | ----------------- |
| **User** | End user on a phone | — |
| **Application** | Camera, gallery pick, navigation and screens | `src/components/scan/CameraCapture.tsx`, `expo-image-picker` / preview in `app/(tabs)/scan.tsx`, `expo-router` under `app/` |
| **Processing** | Resize/compress 224×224, tensor prep, TFLite run, top class + confidence | `src/utils/image.ts`, `src/services/ml.ts`, `src/hooks/useClassification.ts` |
| **On-device storage** | Model file, last N scans JSON, disease text keyed by label | `assets/model/model.tflite`, `src/store/useScanStore.ts`, `src/constants/diseases.ts` |
| **Optional LLM tier** | Streaming chat to OpenAI via Express | `server/src/`, `src/services/chat.ts` — **no primary navigation to chat** while entrypoint is removed |

## Data flow (scan path)

```mermaid
sequenceDiagram
  participant User as Farmer
  participant App as ApplicationLayer
  participant Pre as Preprocessing
  participant ML as TFLiteClassifier
  participant Store as AsyncStorage

  User->>App: Capture or pick image
  App->>Pre: preprocessForInference
  Pre->>ML: classifyImage
  ML->>ML: run model optional mock
  ML->>App: ClassificationResult
  App->>Store: addScan ScanRecord
  App->>User: Results screen
```

## Notes

- **Expo Go**: TFLite native module may be unavailable; `ml.ts` falls back to **mock** classification so the rest of the UI still works.
- **Dev client**: Real inference requires a dev build with `model.tflite` present and labels aligned with `MODEL_LABELS` in `src/services/ml.ts`.
