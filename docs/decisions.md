# GestureForge — Architecture Decision Records

## 1. Overview

This document records significant architectural and technical decisions made throughout the development of GestureForge.

Architecture Decision Records (ADRs) capture the context, rationale, alternatives and consequences associated with important engineering decisions.

Decisions may be revisited as the system evolves. Superseded decisions will be retained to preserve the architectural history of the project.

## 2. Decision Index

| ID | Decision | Status |
|---|---|---|
| ADR-001 | Client-side browser architecture | Accepted |
| ADR-002 | React and TypeScript technology stack | Accepted |
| ADR-003 | MediaPipe for hand landmark detection | Accepted |
| ADR-004 | Custom geometric gesture recognition | Accepted |
| ADR-005 | Modular processing pipeline | Accepted |
| ADR-006 | Independent gesture-recognition engine | Accepted |
| ADR-007 | Initial single-hand static gesture recognition | Accepted |
| ADR-008 | Continuous tracking data and discrete gesture events | Accepted |
| ADR-009 | Single repository and incremental architecture | Accepted |

---

## ADR-001 — Client-Side Browser Architecture

**Status:** Accepted

### Context

GestureForge requires access to a webcam, real-time hand tracking and a demonstration interface.

The initial system does not require persistent storage, user accounts or remote processing.

### Decision

Implement GestureForge as a client-side browser application without a backend service.

Webcam processing, gesture recognition and event generation will occur locally within the browser.

### Alternatives Considered

- Client-server architecture with remote computer vision processing.
- Native desktop application.
- Local backend service responsible for hand tracking.

### Consequences

**Benefits:**

- Reduced infrastructure and deployment complexity.
- Improved webcam privacy.
- No network latency associated with remote video processing.
- Accessible through a compatible web browser.

**Trade-offs:**

- Subject to browser API limitations.
- Processing performance depends on the user's device.
- Future hardware integrations may require additional communication mechanisms or supporting services.

---

## ADR-002 — React and TypeScript Technology Stack

**Status:** Accepted

### Context

GestureForge requires a presentation layer, maintainable application logic and clearly defined contracts between processing components.

### Decision

Use React and TypeScript for application development, with Vite providing development and build tooling.

Use ESLint for static code analysis and introduce Vitest for automated testing.

### Alternatives Considered

- React with JavaScript.
- Vanilla TypeScript without a frontend framework.
- Native desktop application frameworks.

### Consequences

**Benefits:**

- Compile-time type checking.
- Explicit data contracts between components.
- Familiar component-based interface development.
- Suitable tooling for automated testing and continuous integration.

**Trade-offs:**

- Additional TypeScript learning requirements.
- Dependency on the JavaScript and browser ecosystem.
- React lifecycle management must be considered when managing real-time processing and external resources.

---

## ADR-003 — MediaPipe for Hand Landmark Detection

**Status:** Accepted

### Context

Reliable hand detection and landmark estimation require computer vision capabilities that would be complex and time-consuming to develop independently.

The primary engineering focus of GestureForge is gesture interpretation, event reliability and reusable system architecture.

### Decision

Use MediaPipe Tasks Vision for hand detection and landmark estimation.

Encapsulate MediaPipe-specific functionality within the hand-tracking module wherever practical.

### Alternatives Considered

- Developing and training a custom hand-tracking model.
- Using alternative computer vision libraries or pretrained models.
- Remote hand-tracking services.

### Consequences

**Benefits:**

- Reduces the complexity of implementing computer vision from scratch.
- Provides structured hand landmark data.
- Allows development effort to focus on gesture recognition and system behaviour.
- Supports local browser-based processing.

**Trade-offs:**

- Dependency on an external library and pretrained model.
- Tracking accuracy is constrained by the underlying model.
- Browser compatibility and runtime performance require evaluation.
- Library-specific data structures may require conversion into internal data contracts.

---

## ADR-004 — Custom Geometric Gesture Recognition

**Status:** Accepted

### Context

Prebuilt gesture-recognition systems can classify supported gestures without requiring custom recognition algorithms.

However, GestureForge aims to provide meaningful engineering experience and control over how gestures are defined and interpreted.

### Decision

Use MediaPipe primarily for hand landmark detection and develop custom geometric algorithms for gesture classification.

Recognition logic will analyse relationships between landmarks, potentially including distances, vectors, joint angles and normalised hand geometry.

### Alternatives Considered

- Using MediaPipe's prebuilt gesture classifications directly.
- Training a custom machine learning classifier.
- Using a hybrid classification approach from the beginning.

### Consequences

**Benefits:**

- Greater control over gesture definitions.
- More transparent and explainable classification logic.
- Opportunities to develop computational geometry skills.
- Recognition algorithms can be tested independently using synthetic landmark data.
- Greater flexibility when introducing custom gestures.

**Trade-offs:**

- Increased development and testing effort.
- Recognition thresholds may require calibration.
- Rule-based algorithms may struggle with ambiguous or unusual hand poses.
- Robust recognition across different hand orientations and users requires careful evaluation.

---

## ADR-005 — Modular Processing Pipeline

**Status:** Accepted

### Context

GestureForge must transform webcam input into increasingly meaningful forms of information.

Combining camera management, tracking, recognition and event processing within a single component would increase coupling and reduce maintainability.

### Decision

Adopt a modular processing pipeline consisting of:

1. Camera management.
2. Hand tracking.
3. Gesture recognition.
4. Gesture event processing.

Presentation and future integrations will consume appropriate outputs from the pipeline.

TypeScript data contracts will define communication boundaries between components.

### Alternatives Considered

- A single monolithic processing component.
- Placing all processing logic directly within React components.
- A more complex service-oriented architecture.

### Consequences

**Benefits:**

- Clear separation of responsibilities.
- Improved maintainability and testability.
- Individual stages can be developed and verified incrementally.
- Reduced impact when modifying individual processing stages.

**Trade-offs:**

- Requires coordination between processing modules.
- Data contracts must remain consistent.
- Excessive abstraction or unnecessary data conversion could introduce complexity and processing overhead.

---

## ADR-006 — Independent Gesture-Recognition Engine

**Status:** Accepted

### Context

GestureForge may eventually support multiple software and hardware integrations.

Embedding recognition algorithms directly within React components or integration-specific logic would limit their reusability.

### Decision

Keep core gesture-recognition, geometry and event-processing logic independent of React and specific external integrations.

React will provide the presentation layer and consume engine outputs through defined interfaces.

### Alternatives Considered

- Implementing gesture recognition directly within React components.
- Designing the engine around a specific target application.
- Creating separate recognition implementations for each integration.

### Consequences

**Benefits:**

- Core algorithms can be tested independently of the user interface.
- Future integrations can reuse existing recognition functionality.
- Presentation technologies can evolve without requiring substantial changes to recognition algorithms.
- Clearer architectural boundaries.

**Trade-offs:**

- Requires explicit coordination between the engine and presentation layer.
- Engine lifecycle and state management require deliberate design.
- Appropriate public interfaces must be established as the engine evolves.

---

## ADR-007 — Initial Single-Hand Static Gesture Recognition

**Status:** Accepted

### Context

Hand-tracking systems can support multiple hands, dynamic gestures and complex motion sequences.

Introducing all these capabilities initially would increase implementation complexity and make verification more difficult.

### Decision

Limit the initial gesture-recognition implementation to single-hand static gestures.

The initial supported gestures will include:

- Open palm.
- Closed fist.
- Pointing up.
- Victory.
- Thumbs up.

Unsupported hand poses will be represented as unknown, separately from the absence of a detected hand.

Multi-hand tracking and dynamic gestures will remain future extensions.

### Alternatives Considered

- Supporting multiple hands from the beginning.
- Prioritising dynamic motion recognition.
- Supporting a larger initial gesture library.

### Consequences

**Benefits:**

- Manageable initial implementation scope.
- Simpler recognition rules and state management.
- More focused automated testing.
- Establishes a foundation for future recognition capabilities.

**Trade-offs:**

- Initial gesture vocabulary is limited.
- Complex two-handed interactions are unsupported.
- Dynamic gestures require additional temporal processing in future development.

---

## ADR-008 — Continuous Tracking Data and Discrete Gesture Events

**Status:** Accepted

### Context

Potential GestureForge integrations have different information requirements.

Application controls may require individual gesture events, while robotic hardware may require continuous landmark or joint-position information.

Restricting the engine to discrete gesture events could unnecessarily limit future integrations.

### Decision

Design GestureForge to expose two complementary forms of output:

- Continuous structured hand-tracking data.
- Discrete structured gesture events.

Hardware-specific transformations, actuator mappings and communication protocols will remain outside the core engine.

### Alternatives Considered

- Exposing only discrete gesture events.
- Exposing only continuous landmark data.
- Designing engine outputs around a specific robotic device or external application.

### Consequences

**Benefits:**

- Supports a wider range of potential integrations.
- Preserves access to tracking information independently of recognition.
- Enables future continuous finger-motion replication.
- Avoids committing the architecture to a specific integration target.

**Trade-offs:**

- Requires separate data contracts for tracking observations and gesture events.
- Consumers of continuous data may need to manage higher update frequencies.
- Future physical hardware integrations will require additional calibration, communication, fault handling and safety mechanisms.

---

## ADR-009 — Single Repository and Incremental Architecture

**Status:** Accepted

### Context

GestureForge is initially a personal software engineering project developed by a single developer.

Although the system is intended to contain reusable components, its final integration requirements and public interfaces are not yet established.

### Decision

Maintain the demonstration application, core engine, tests and documentation within a single Git repository.

Introduce directories, abstractions, interfaces and architectural patterns incrementally as functionality requires them.

Use a lightweight feature-branch development workflow with a stable main branch.

### Alternatives Considered

- Maintaining separate repositories for the engine and demonstration application.
- Publishing the core engine as an independent npm package from the beginning.
- Establishing a multi-package workspace before implementing core functionality.

### Consequences

**Benefits:**

- Simplified project configuration and dependency management.
- Reduced development and maintenance overhead.
- Easier coordination between the core engine and demonstration application.
- Architectural decisions can be informed by practical implementation experience.

**Trade-offs:**

- Independent engine distribution may require future restructuring.
- Architectural boundaries must be maintained through code organisation and review.
- Repository organisation may require revision as integrations are introduced.

---

## 3. Deferred Architectural Decisions

The following decisions will be evaluated when their associated functionality is developed:

- Landmark coordinate conventions and normalisation.
- Gesture-classification thresholds.
- Frame-processing and scheduling mechanisms.
- Gesture stabilisation algorithms.
- Event timestamp conventions.
- Public engine interface design.
- Performance optimisation and concurrency.
- Hardware communication protocols.
- External integration targets.
- Independent engine distribution.

These decisions are intentionally deferred until sufficient implementation experience or technical evidence is available.

## 4. Decision Management

New ADRs will be introduced when significant architectural decisions are made.

Existing decisions may be revised or superseded when requirements, technical constraints or implementation evidence justify an alternative approach.

Each new record should include:

- Unique identifier and descriptive title.
- Decision status.
- Context.
- Selected approach.
- Alternatives considered.
- Benefits and trade-offs.

Minor implementation details that do not significantly affect the architecture do not require separate ADRs.