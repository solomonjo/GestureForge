# GestureForge — Development Roadmap

## 1. Overview

GestureForge will be developed incrementally through a series of milestones, with each milestone delivering a functional and verifiable improvement to the system.

Development will prioritise correctness, maintainability, testability and meaningful engineering depth before introducing additional complexity or external integrations.

Each milestone will include defined objectives, implementation tasks and completion criteria.

## 2. Milestone Summary

| Milestone | Description | Status |
|---|---|---|
| M0 | Project Foundations | Complete |
| M1 | Webcam Capture | In Progress |
| M2 | Hand Tracking | Planned |
| M3 | Gesture Recognition Engine | Planned |
| M4 | Reliable Gesture Events | Planned |
| M5 | Reusable Engine | Planned |
| M6 | Quality and Initial Release | Planned |
| Future | Software and Hardware Integrations | Deferred |

## 3. Milestones

### M0 — Project Foundations

**Objective:** Establish a documented, reproducible and maintainable development environment.

#### Tasks

- [x] Define project objectives and scope.
- [x] Establish initial functional and non-functional requirements.
- [x] Define the initial system architecture.
- [x] Create the GitHub repository.
- [x] Establish the local Git repository and development workflow.
- [x] Initialise React, TypeScript and Vite.
- [x] Configure and verify ESLint.
- [x] Verify the initial production build.
- [x] Remove unnecessary starter code and establish a clean application baseline.
- [x] Create the initial README.
- [x] Document system requirements.
- [x] Document system architecture.
- [x] Establish the development roadmap.
- [x] Record initial architecture decisions.
- [x] Select a project licence.
- [x] Verify the final application baseline.
- [x] Create initial Git commits.
- [x] Push and verify the repository on GitHub.

#### Completion Criteria

- The application runs successfully in the local development environment.
- Static analysis and production builds complete without errors.
- Initial project documentation is complete.
- The project is available on GitHub.
- A stable baseline exists for feature development.

---

### M1 — Webcam Capture

**Objective:** Establish reliable webcam access and video stream management.

**Related requirements:** FR-01, FR-02, FR-10, NFR-04, NFR-05, NFR-07.

#### Tasks

- [x] Create a camera-management service.
- [x] Request webcam access using the browser MediaDevices API.
- [x] Display the live video stream.
- [ ] Implement camera start and stop controls.
- [ ] Represent camera lifecycle states.
- [ ] Handle denied permissions and unavailable cameras.
- [ ] Release camera resources when no longer required.
- [ ] Verify camera behaviour under normal and failure conditions.

#### Completion Criteria

- The user can start and stop the webcam.
- The live video stream is displayed correctly.
- Camera failures are handled with meaningful feedback.
- Camera resources are released when capture stops.
- Webcam footage remains local to the browser.
- Linting and production builds pass.

---

### M2 — Hand Tracking

**Objective:** Detect hands and extract structured landmark data from webcam frames.

**Related requirements:** FR-03, FR-04, FR-05, FR-14, NFR-01, NFR-05.

#### Tasks

- [ ] Install MediaPipe Tasks Vision.
- [ ] Configure the hand landmark detection model.
- [ ] Implement the hand-tracking module.
- [ ] Establish a video frame-processing mechanism.
- [ ] Extract landmark coordinates and handedness information.
- [ ] Define internal hand-tracking data contracts.
- [ ] Implement Canvas-based landmark visualisation.
- [ ] Handle frames containing no detected hand.
- [ ] Measure initial tracking performance.
- [ ] Verify tracking resource management.

#### Completion Criteria

- A single hand can be detected in the live video stream.
- Structured landmark data is produced for detected hands.
- Landmarks and their connections are visualised accurately.
- The absence of a hand is handled correctly.
- Tracking data is available independently of gesture classification.
- Tracking responsiveness is evaluated and documented.

---

### M3 — Gesture Recognition Engine

**Objective:** Implement custom algorithms to classify static hand gestures.

**Related requirements:** FR-06, FR-07, NFR-02, NFR-03, NFR-06.

#### Tasks

- [ ] Introduce Vitest.
- [ ] Establish core gesture and landmark types.
- [ ] Implement reusable geometric utilities.
- [ ] Investigate landmark normalisation.
- [ ] Implement finger extension and joint angle calculations where appropriate.
- [ ] Develop static gesture-classification rules.
- [ ] Implement open palm recognition.
- [ ] Implement closed fist recognition.
- [ ] Implement pointing recognition.
- [ ] Implement victory gesture recognition.
- [ ] Implement thumbs-up recognition.
- [ ] Handle unsupported and ambiguous hand poses.
- [ ] Display recognised gestures in the user interface.
- [ ] Create automated tests for geometry and recognition logic.
- [ ] Evaluate recognition accuracy under varied conditions.

#### Completion Criteria

- All initially supported gestures can be recognised.
- Unsupported poses are classified as unknown.
- Missing hands are distinguished from unknown gestures.
- Recognition logic remains independent of React and camera access.
- Core geometric and classification logic is covered by automated tests.
- Known recognition limitations are documented.

---

### M4 — Reliable Gesture Events

**Objective:** Convert individual gesture classifications into reliable, reusable events.

**Related requirements:** FR-08, FR-09, NFR-05, NFR-06.

#### Tasks

- [ ] Define gesture event types and data contracts.
- [ ] Establish timestamp conventions.
- [ ] Implement temporal gesture stabilisation.
- [ ] Implement gesture state management.
- [ ] Detect gesture start and end transitions.
- [ ] Prevent unintended repeated events.
- [ ] Handle temporary classification inconsistencies.
- [ ] Handle tracking interruptions.
- [ ] Implement gesture event history in the user interface.
- [ ] Test gesture transitions using synthetic observation sequences.
- [ ] Evaluate event reliability and latency.

#### Completion Criteria

- Stable gesture transitions produce structured events.
- Holding a gesture does not generate unintended repeated events.
- Brief classification inconsistencies are handled appropriately.
- Tracking loss produces defined and predictable behaviour.
- Event-processing logic is independently testable.
- Automated state-transition tests pass.

---

### M5 — Reusable Engine

**Objective:** Establish a cohesive engine interface that is independent of specific applications.

**Related requirements:** FR-08, FR-14, NFR-02, NFR-03, NFR-06.

#### Tasks

- [ ] Review boundaries between core modules.
- [ ] Establish a public engine interface.
- [ ] Coordinate tracking, recognition and event processing.
- [ ] Expose continuous hand-tracking data.
- [ ] Expose structured gesture events.
- [ ] Introduce configurable recognition settings where appropriate.
- [ ] Refactor unnecessary coupling between the engine and presentation.
- [ ] Document engine usage and lifecycle management.
- [ ] Verify integration through the React demonstration interface.
- [ ] Test interactions between core components.

#### Completion Criteria

- Consumers can access hand-tracking data and gesture events through defined interfaces.
- Core recognition and event processing remain independent of React.
- The demonstration interface consumes the engine through defined boundaries.
- External integrations can be introduced without modifying core recognition algorithms.
- Engine usage and configuration are documented.

---

### M6 — Quality and Initial Release

**Objective:** Prepare GestureForge for a stable, documented portfolio release.

**Related requirements:** All essential functional and non-functional requirements.

#### Tasks

- [ ] Review implementation against the requirements specification.
- [ ] Expand automated test coverage where necessary.
- [ ] Configure GitHub Actions for linting, testing and production builds.
- [ ] Evaluate gesture recognition accuracy and reliability.
- [ ] Measure tracking performance and gesture event latency.
- [ ] Address significant bugs and performance issues.
- [ ] Improve the demonstration interface.
- [ ] Review accessibility and usability.
- [ ] Document testing procedures and known limitations.
- [ ] Update architecture and requirements documentation.
- [ ] Add screenshots and demonstration media to the README.
- [ ] Review dependency and licensing considerations.
- [ ] Create a versioned GitHub release.

#### Completion Criteria

- Essential requirements are satisfied and verified.
- Automated tests, linting and production builds pass.
- Continuous integration is operational.
- Performance measurements and known limitations are documented.
- Setup and usage instructions are reproducible.
- A functional demonstration is available.
- A stable initial release is published on GitHub.

---

## 4. Potential Future Extensions

Future development will be evaluated after the initial core engine has been established.

### Software Integration

- External music player control.
- Configurable gesture-to-action mappings.
- External application controls.
- Application-specific integration adapters.

### Hardware Integration

- ESP32 communication.
- LED and OLED display control.
- Embedded system gesture-event processing.
- Programmable robotic hand control.
- Continuous finger-motion replication.

### Engine Enhancements

- Dynamic gesture recognition.
- Multi-hand tracking.
- Additional gesture definitions.
- User-specific gesture calibration.
- Advanced temporal filtering.
- Performance optimisation through Web Workers where justified.
- Independent library or npm package distribution.

No specific extension is committed to until its feasibility, complexity and engineering value have been evaluated.

## 5. Development Workflow

Each feature will generally follow the following development cycle:

1. Define the relevant requirements and acceptance criteria.
2. Create a GitHub Issue where appropriate.
3. Create a dedicated development branch.
4. Implement the functionality incrementally.
5. Review the implementation.
6. Verify functionality through manual or automated testing.
7. Create meaningful Git commits.
8. Push the development branch to GitHub.
9. Review and merge through a pull request.
10. Update relevant project documentation.

The main branch should remain stable and buildable throughout development.

## 6. Quality Gates

Before completed functionality is merged into the main branch:

- The relevant acceptance criteria should be satisfied.
- ESLint should complete without errors.
- The production build should complete successfully.
- Relevant automated tests should pass once testing infrastructure is established.
- Significant architectural changes should be documented.
- Known limitations or unresolved issues should be recorded.

Continuous integration will progressively automate these checks.

## 7. Roadmap Management

This roadmap is a living document.

Tasks and milestone boundaries may be revised in response to implementation experience, technical constraints, verification results and changing project requirements.

Development will prioritise completing a reliable core system before expanding into optional integrations.