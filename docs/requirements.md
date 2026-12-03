# GestureForge — Requirements Specification

## 1. Purpose

GestureForge is a reusable, real-time hand-tracking and gesture-recognition system that transforms webcam input into structured hand-tracking data and gesture events.

The system is intended to provide a foundation for future software and hardware integrations without depending on any particular target application.

## 2. Project Objectives

- Develop a reliable, real-time hand-tracking system.
- Implement custom geometric gesture-recognition algorithms.
- Generate structured and reusable gesture events.
- Maintain separation between core processing logic and presentation.
- Enable future software and hardware integrations.
- Apply incremental development, automated testing and sound software engineering practices.

## 3. Functional Requirements

### Core Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The system shall request access to the user's webcam. | Essential |
| FR-02 | The system shall display a live webcam feed. | Essential |
| FR-03 | The system shall detect at least one hand within the video stream. | Essential |
| FR-04 | The system shall extract structured hand landmark coordinates. | Essential |
| FR-05 | The system shall visualise detected hand landmarks and their connections. | Essential |
| FR-06 | The system shall recognise a predefined set of static hand gestures. | Essential |
| FR-07 | The system shall display the currently recognised gesture. | Essential |
| FR-08 | The system shall generate structured gesture events. | Essential |
| FR-09 | The system shall prevent unintended repeated gesture events. | Essential |
| FR-10 | The system shall allow users to start and stop hand tracking. | Essential |
| FR-11 | The system shall allow gesture-recognition settings to be configured. | Deferred |
| FR-12 | The system shall recognise dynamic gestures involving movement. | Deferred |
| FR-13 | The system shall support simultaneous tracking of multiple hands. | Deferred |
| FR-14 | The system shall expose structured hand-tracking data independently of gesture events. | Essential |

## 4. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Performance | The system shall provide responsive, near-real-time hand tracking and gesture recognition. |
| NFR-02 | Maintainability | The system shall separate camera management, hand tracking, gesture recognition, event processing and presentation responsibilities. |
| NFR-03 | Extensibility | The system shall allow new gestures and integrations to be introduced without substantial modifications to unrelated components. |
| NFR-04 | Privacy | Webcam footage shall be processed locally and shall not be transmitted or stored by default. |
| NFR-05 | Reliability | The system shall gracefully handle missing hands, denied camera permissions, tracking interruptions and camera failures. |
| NFR-06 | Testability | Core recognition and event-processing logic shall be testable independently of the webcam and React user interface. |
| NFR-07 | Usability | The system shall provide clear visual feedback regarding camera status, hand tracking and gesture recognition. |
| NFR-08 | Compatibility | The initial implementation shall support modern desktop Chromium browsers on macOS. |

Quantitative performance targets and detailed acceptance criteria will be established during implementation and verification.

## 5. Initial Gesture Definitions

The initial implementation will focus on single-hand static gesture recognition.

| Gesture identifier | Description |
|---|---|
| `OPEN_PALM` | Hand open with fingers extended. |
| `CLOSED_FIST` | Hand closed with fingers curled. |
| `POINT_UP` | Index finger extended upwards while the remaining fingers are curled. |
| `VICTORY` | Index and middle fingers extended while the remaining fingers are curled. |
| `THUMBS_UP` | Thumb extended upwards while the remaining fingers are curled. |
| `UNKNOWN` | A detected hand pose that does not sufficiently match a supported gesture. |

The absence of a detected hand shall be distinguished from an unrecognised hand pose.

Detailed geometric classification rules and recognition thresholds will be defined during the gesture-recognition milestone.

## 6. Scope

### 6.1 In Scope — Initial Release

- Webcam capture and lifecycle management.
- Single-hand tracking.
- Hand landmark extraction and visualisation.
- Static gesture recognition.
- Temporal gesture stabilisation.
- Structured gesture event generation.
- Access to continuous hand-tracking data.
- Browser-based demonstration interface.
- Automated testing.
- Technical documentation and continuous integration.

### 6.2 Out of Scope — Initial Release

- Backend services and databases.
- User authentication.
- Custom machine learning model training.
- Operating system controls.
- External music player integration.
- ESP32 communication and hardware control.
- Robotic or prosthetic hand integration.
- Continuous robotic finger-motion replication.
- Dynamic gesture recognition.
- Multi-hand tracking.
- Dedicated mobile applications.

These scope boundaries may be revised following completion of the initial release.

## 7. Constraints

- The initial implementation will operate entirely within the browser.
- MediaPipe Tasks Vision will provide hand detection and landmark estimation.
- Gesture classification will use custom algorithms rather than relying exclusively on prebuilt gesture classifiers.
- The primary development environment is macOS.
- React will provide the presentation layer without tightly coupling the core engine to the user interface.

## 8. Future Integration Considerations

GestureForge will remain independent of any particular integration target.

Potential future applications include:

- External music player control.
- Custom application gesture mappings.
- ESP32-based embedded systems.
- Robotic hand control.
- Continuous finger-motion replication.

Future integrations may consume discrete gesture events, continuous hand-tracking data or a combination of both.

No specific integration, hardware platform or communication protocol is committed to within the initial release.

## 9. Requirements Management

This document is a living specification and will evolve throughout development.

Requirements will retain unique identifiers to support traceability between implementation tasks, GitHub Issues, acceptance criteria and automated tests.

Significant changes to requirements or architectural constraints will be documented alongside their rationale.