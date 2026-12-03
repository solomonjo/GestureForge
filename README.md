# GestureForge

A reusable, real-time hand-tracking and gesture-recognition engine for software and hardware integrations.

## Overview

GestureForge is a browser-based computer vision project that aims to transform webcam input into structured hand-tracking data and gesture events.

The system is designed to operate independently of specific applications, allowing future integrations with external software, embedded systems and robotic hardware.

GestureForge emphasises modular architecture, maintainability, real-time processing and software reliability.

## Project Status

**In active development — Milestone 1: Webcam Capture**

Milestone 0 (Project Foundations) is complete.

The development environment, initial system architecture,
project documentation and version control workflow have
been established.

The next milestone focuses on reliable webcam capture
and camera lifecycle management.

## Planned Features

- [ ] Live webcam capture and camera management
- [ ] Real-time hand detection and landmark extraction
- [ ] Hand landmark visualisation using HTML Canvas
- [ ] Custom geometric gesture-recognition algorithms
- [ ] Temporal gesture stabilisation
- [ ] Structured gesture event generation
- [ ] Configurable recognition settings
- [ ] Reusable, application-independent gesture engine
- [ ] Automated testing and continuous integration

## Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Type-safe application and core engine logic |
| React | User interface |
| Vite | Development and build tooling |
| MediaPipe Tasks Vision | Hand detection and landmark estimation (planned) |
| HTML Canvas | Hand landmark visualisation (planned) |
| ESLint | Static code analysis |
| Vitest | Automated testing (planned) |
| GitHub Actions | Continuous integration (planned) |

## Architecture

GestureForge follows a modular processing pipeline that separates camera management, hand tracking, gesture recognition, event processing and presentation.

The core recognition and event-processing logic will remain independent of React, enabling future software and hardware integrations without tightly coupling them to the user interface.

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git
- A modern desktop browser
- A webcam for future hand-tracking functionality

### Installation

```bash
git clone https://github.com/solomonjo/GestureForge.git
cd GestureForge
npm ci
```

### Running Locally

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Code Quality

Run static code analysis:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Project Documentation

- [Requirements and Scope](docs/requirements.md)
- [System Architecture](docs/architecture.md)
- [Development Roadmap](docs/roadmap.md)
- [Architecture Decision Records](docs/decisions.md)

## Potential Future Extensions

- External music player control
- Custom application gesture mappings
- ESP32 microcontroller integration
- Robotic hand control and continuous finger-motion replication
- Dynamic gesture recognition
- Multi-hand tracking

Future integrations will be evaluated after the core engine has been established.

## Development Objectives

GestureForge is being developed as a personal software engineering project with an emphasis on:

- Modular software architecture
- Computer vision and computational geometry
- Real-time and event-driven systems
- Software verification and validation
- Hardware and software integration
- Incremental development and version control

## Licence

GestureForge is licensed under the MIT Licence.

See [LICENSE](LICENSE) for details.

