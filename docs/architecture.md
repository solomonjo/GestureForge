# GestureForge — System Architecture

## 1. Overview

GestureForge adopts a modular, client-side processing pipeline that transforms webcam input into structured hand-tracking data and gesture events.

The architecture separates input management, computer vision, gesture recognition, event processing and presentation to support maintainability, testability and future extensibility.

The initial implementation will operate entirely within the browser without requiring a backend service.

## 2. Architectural Principles

- **Separation of concerns:** Components maintain distinct responsibilities.
- **Single responsibility:** Each module has a clearly defined primary purpose.
- **Loose coupling:** Components communicate through defined data contracts rather than relying on internal implementation details.
- **Testability:** Core recognition and event-processing logic can be tested independently of physical hardware and the user interface.
- **Extensibility:** New gestures and integrations can be introduced without substantial changes to unrelated components.
- **Incremental development:** Architectural complexity is introduced only when justified by project requirements.

## 3. High-Level Architecture

```mermaid
flowchart TD
    Webcam[Physical Webcam]

    subgraph Input["Input Layer"]
        Camera[Camera Service]
    end

    subgraph Core["GestureForge Core"]
        Tracker[Hand Tracker]
        Geometry[Geometry Utilities]
        Recogniser[Gesture Recogniser]
        Processor[Gesture Event Processor]

        Tracker --> Recogniser
        Geometry --> Recogniser
        Recogniser --> Processor
    end

    subgraph Presentation["Presentation Layer"]
        UI[React Interface]
        Canvas[Canvas Visualisation]
    end

    subgraph Future["Future Integrations"]
        Software[External Applications]
        Hardware[ESP32 and Robotic Hardware]
    end

    Webcam --> Camera
    Camera --> Tracker
    Camera --> UI
    Tracker --> Canvas
    Tracker --> UI
    Recogniser --> UI
    Processor --> UI

    Tracker -. Continuous Tracking Data .-> Hardware
    Processor -. Gesture Events .-> Software
    Processor -. Gesture Events .-> Hardware
```

Solid connections represent planned initial system data flows or component dependencies.

Dashed connections represent potential future integrations that are outside the initial release scope.

## 4. Component Responsibilities

### 4.1 Camera Service

Responsible for managing webcam access and the video stream lifecycle.

Responsibilities:

- Request camera permissions.
- Initialise the video stream.
- Start and stop camera capture.
- Handle camera access errors.
- Release camera resources when no longer required.

Input: Camera control requests.

Output: Browser media stream.

Related requirements: FR-01, FR-02, FR-10, NFR-05.

### 4.2 Hand Tracker

Responsible for converting video frames into structured hand landmark data using MediaPipe Tasks Vision.

Responsibilities:

- Initialise the MediaPipe hand-tracking model.
- Process video frames.
- Detect the presence of a hand.
- Extract hand landmark coordinates.
- Provide handedness information.
- Represent frames in which no hand is detected.
- Manage tracking-related resources.

Input: Video frames.

Output: Structured hand-tracking results.

Related requirements: FR-03, FR-04, FR-14.

### 4.3 Geometry Utilities

Responsible for reusable mathematical operations on hand landmark data.

Potential operations:

- Euclidean distance calculations.
- Vector calculations.
- Joint angle calculations.
- Landmark normalisation.
- Finger extension analysis.

Geometry utilities will remain independent of React, camera access and MediaPipe-specific implementation details wherever practical.

Related requirements: FR-06, NFR-03, NFR-06.

### 4.4 Gesture Recogniser

Responsible for classifying detected hand poses using custom geometric algorithms.

Responsibilities:

- Analyse hand landmark coordinates.
- Evaluate geometric relationships between landmarks.
- Classify supported static gestures.
- Identify unsupported or ambiguous hand poses.

Input: Structured hand landmark data.

Output: Gesture classification.

The recogniser will distinguish between an unrecognised hand pose and the absence of a detected hand through the surrounding tracking and classification data contracts.

Related requirements: FR-06, NFR-06.

### 4.5 Gesture Event Processor

Responsible for transforming classifications over time into reliable gesture events.

Responsibilities:

- Maintain gesture state across successive observations.
- Stabilise inconsistent classifications.
- Prevent unintended repeated events.
- Detect gesture transitions.
- Generate structured gesture events.
- Handle interruptions in tracking.

Input: Timestamped gesture observations.

Output: Stabilised gesture state and structured gesture events.

Related requirements: FR-08, FR-09, NFR-05, NFR-06.

### 4.6 Presentation Layer

Responsible for displaying system information and handling user interactions.

Responsibilities:

- Display the live webcam feed.
- Visualise hand landmarks using HTML Canvas.
- Display recognised gestures.
- Present gesture event history.
- Provide camera and tracking controls.
- Display system status and errors.
- Present performance information where appropriate.

React will act as a consumer of the core engine rather than containing the recognition algorithms.

Related requirements: FR-02, FR-05, FR-07, FR-10, NFR-07.

## 5. Data Flow

The primary processing pipeline consists of the following stages:

1. The camera service obtains a live webcam stream.
2. The hand tracker processes video frames.
3. MediaPipe produces hand landmark information.
4. The gesture recogniser analyses the landmark data using geometry utilities.
5. The gesture event processor evaluates classifications over time.
6. Stabilised gesture events are generated.
7. The presentation layer displays tracking information, classifications and events.

Hand-tracking data is also available independently of gesture classification and event generation.

## 6. Data Contracts

TypeScript types and interfaces will define the structure of information exchanged between components.

The following represent preliminary data contracts. Their exact definitions will be refined during implementation.

### Hand Landmark

```typescript
interface HandLandmark {
  x: number;
  y: number;
  z: number;
}
```

Represents a three-dimensional landmark coordinate.

### Gesture Type

```typescript
type GestureType =
  | "OPEN_PALM"
  | "CLOSED_FIST"
  | "POINT_UP"
  | "VICTORY"
  | "THUMBS_UP"
  | "UNKNOWN";
```

Represents a supported gesture classification or an unrecognised hand pose.

### Gesture Event

```typescript
interface GestureEvent {
  gesture: GestureType;
  type: GestureEventType;
  timestamp: number;
}
```

Represents a structured gesture event that may be consumed by the presentation layer or future integrations.

Event types, timestamp conventions, coordinate systems and tracking-result structures will be formally defined during their corresponding implementation milestones.

## 7. Engine Outputs

GestureForge is designed to support two complementary forms of output.

| Output | Description |
|---|---|
| Continuous hand-tracking data | Provides landmark coordinates and associated tracking information for successive observations. |
| Discrete gesture events | Provides structured notifications when recognised gesture state transitions occur. |

Continuous hand-tracking data may eventually support joint angle calculations and robotic motion replication.

Discrete gesture events may support application controls, gesture mappings and hardware commands.

Hardware-specific mapping and communication logic will remain separate from the core recognition engine.

## 8. Proposed Source Code Structure

```text
GestureForge/
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── roadmap.md
│   └── decisions.md
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── core/
│   │   ├── tracking/
│   │   ├── recognition/
│   │   ├── events/
│   │   ├── geometry/
│   │   └── types/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

### Directory Responsibilities

| Directory | Responsibility |
|---|---|
| `components/` | React presentation components. |
| `hooks/` | React lifecycle management and engine integration. |
| `services/` | Browser services such as camera management. |
| `core/tracking/` | Hand tracking and MediaPipe integration. |
| `core/recognition/` | Gesture classification algorithms. |
| `core/events/` | Gesture state management and event processing. |
| `core/geometry/` | Mathematical utilities. |
| `core/types/` | Shared engine types and data contracts. |
| `docs/` | Project documentation. |
| `public/` | Static application resources. |

This structure represents the intended direction of the codebase rather than its current implementation.

Directories and modules will be introduced incrementally as functionality is developed.

## 9. Dependency Boundaries

The following dependency rules will guide implementation:

- Core recognition and event-processing modules shall not depend on React.
- Geometry utilities shall not depend on presentation or camera-management logic.
- MediaPipe-specific processing shall be primarily contained within the tracking module.
- The presentation layer may consume core engine outputs.
- Future integration modules may consume core engine outputs.
- The core engine shall not depend on specific external applications or hardware integrations.

These boundaries support independent testing and reduce coupling between components.

## 10. Privacy and Resource Management

Webcam processing will occur locally within the browser.

Video footage will not be transmitted or stored by default.

Camera streams, frame-processing loops and tracking-related resources must be released appropriately when tracking stops or when the application no longer requires them.

## 11. Performance Considerations

The initial implementation will prioritise correctness and maintainability before introducing performance optimisations.

Potential areas for evaluation include:

- Frame-processing frequency.
- Gesture-recognition latency.
- CPU and memory utilisation.
- Redundant frame processing.
- User interface responsiveness.

Web Workers and other concurrency mechanisms may be considered if performance measurements demonstrate a need for them.

## 12. Testing Considerations

The architecture will support automated verification through:

- Unit tests for geometric calculations.
- Unit tests for gesture-classification algorithms.
- Tests for gesture state transitions and event generation.
- Tests using synthetic or recorded landmark data.
- Integration testing between major components.
- Manual verification of camera access and real-time tracking.

A detailed testing strategy will be established as the relevant components are implemented.

## 13. Future Extensibility

Potential future extensions include:

- Application-specific gesture mappings.
- External music player control.
- ESP32 communication.
- Robotic hand control.
- Continuous joint angle and finger-motion estimation.
- Dynamic gesture recognition.
- Multi-hand tracking.

The architecture does not commit to any specific integration target, communication protocol or hardware platform.

## 14. Architecture Evolution

This document represents the initial proposed architecture of GestureForge.

The architecture will evolve incrementally in response to implementation experience, verification results and changing project requirements.

Significant architectural decisions and their rationale will be recorded in `decisions.md`.
