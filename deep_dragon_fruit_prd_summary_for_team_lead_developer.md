# 📄 DeepDragonFruit — PRD Summary (For Team Lead Developer)

## 1. Project Overview

DeepDragonFruit is a **mobile application** that enables farmers to detect diseases in dragon fruit plants using AI and receive **interactive recommendations via a chat-based assistant**.

The system combines:
- 📷 Image-based disease detection (CNN model)
- 💬 Conversational AI assistant (ChatGPT-like)
- 📱 Mobile-first UX (simple, fast, accessible)

---

## 2. Tech Stack (Required)

### Mobile App
- **React Native (Expo)**
- **TypeScript**
- **Tailwind (NativeWind or equivalent)**

### AI / Backend
- CNN model (pre-trained, provided or integrated)
- API layer (Node.js or serverless preferred)
- LLM API (for chat assistant)

### State & Utilities (Suggested)
- Zustand / Redux Toolkit (state management)
- React Query / TanStack Query (data fetching)

---

## 3. Core Features

### 3.1 Image Capture & Upload
- Camera integration (Expo Camera)
- Upload from gallery
- Basic validation (blur / low quality check optional)

### 3.2 Disease Detection (AI)
- Send image to model (local or API)
- Receive classification:
  - Healthy
  - Diseased (e.g., Anthracnose)
- Return confidence score

### 3.3 Results Screen
- Display:
  - Disease name
  - Confidence %
  - Short explanation
- Status indicator (Healthy / Diseased)

### 3.4 AI Chat Assistant
- Context-aware chat based on detection result
- Multi-turn conversation
- Suggested prompts
- Uses LLM API with injected context

### 3.5 History
- Store previous scans locally (AsyncStorage or DB)
- Show list of past results

---

## 4. Key User Flow

1. User opens app
2. Tap **Scan Plant**
3. Capture/upload image
4. App processes image
5. Results displayed
6. Chat assistant auto-initiates
7. User interacts with AI

---

## 5. Architecture Overview

### Frontend (Expo App)
- Screens:
  - Home
  - Camera
  - Loading
  - Results
  - Chat
  - History

### Data Flow

```ts
Image → Preprocess → API / Model → Classification Result → Chat Context → LLM → Response
```

### Suggested Structure

```
/src
  /components
  /screens
  /hooks
  /services
    aiService.ts
    chatService.ts
  /store
  /utils
```

---

## 6. AI Chat Integration

### Context Payload

```ts
interface DetectionContext {
  disease: string;
  confidence: number;
  symptoms: string[];
}
```

### Chat Flow

1. Inject detection context into prompt
2. Send to LLM API
3. Stream or return response
4. Render in chat UI

### Requirements
- Must be context-aware
- Must support multi-turn conversation
- Fallback if API fails

---

## 7. Non-Functional Requirements

### Performance
- Image processing ≤ 3 seconds
- Smooth UI transitions

### Usability
- Simple UI (farmer-friendly)
- Minimal steps to complete scan

### Reliability
- Handle network failures gracefully
- Provide fallback messaging

---

## 8. MVP Scope

### Included
- Image capture + upload
- Disease detection (basic classification)
- Results screen
- AI chat (basic Q&A with context)
- History (local storage)

### Excluded (Phase 1)
- Multi-crop support
- Advanced analytics
- IoT integration

---

## 9. Risks & Considerations

- Model accuracy depends on dataset quality
- Connectivity issues for AI chat
- Device performance constraints

---

## 10. Development Notes

- Prefer **modular architecture** for scalability
- Keep AI services abstracted (swap model/API easily)
- Optimize image size before sending to backend
- Ensure clean separation between UI and logic

---

## 11. Definition of Done

- User can scan plant and receive result
- Chat assistant responds correctly with context
- App runs smoothly on mid-range Android devices
- No critical bugs

---

## 12. Final Note

This app should be treated as an **AI-powered assistant**, not just a detection tool.

Focus on:
- Speed
- Simplicity
- Reliability
- Clear user feedback

