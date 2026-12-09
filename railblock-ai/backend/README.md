# RailBlock AI — Phase 1 Backend

This is the foundational backend for the **RailBlock AI** project (SIH 2026), built with Node.js, Express, TypeScript, and MongoDB.

## Synthetic Data Disclaimer

> **IMPORTANT:** This prototype uses synthetic data and does not connect to live Indian Railways systems.

## Safety Disclaimer

> **IMPORTANT:** The prototype provides decision support using explicitly modeled constraints. Production deployment would require validation, authorization, integration, and compliance with applicable Indian Railways rules and procedures.

## Problem Statement
The goal is to provide an AI-Powered Automatic Block Planning engine to Maximize Asset Availability for Train Operations on Indian Railways. This phase (Phase 1) builds the underlying database, REST API, and foundational models representing maintenance tasks, blocks, and trains.

## Phase 1 Scope
- Mongoose schemas + Zod validation
- Express REST API with CRUD + filtering + pagination
- Deterministic synthetic data generation (Sections, Assets, Maintenance Tasks, Trains, Block Windows, Resources)
- Centralized error handling
- *No* optimization, AI, or risk engines are implemented in this phase.

## Future Architecture
- **Phase 1:** MongoDB Data Foundation (This codebase)
- **Phase 2:** Risk + Block Opportunity Engine
- **Phase 3:** Constraint Optimization
- **Phase 4:** Safety Validation + Explainability
- **Phase 5:** Frontend + What-if Simulator

## Technology Stack
- Node.js & TypeScript
- Express.js
- MongoDB & Mongoose
- Zod (Validation)
- Vitest & Supertest (Testing)

## Environment Variables
Copy `.env.example` to `.env`:
```bash
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/railblock_ai
APP_VERSION=0.1.0
CORS_ORIGIN=http://localhost:3000
```

## Setup & Running

### 1. MongoDB Setup
Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017`.

### 2. Generate Data
Generate the deterministic synthetic CSV files in the `data/` directory:
```bash
npm run generate-data
```

### 3. Database Seeding
Read the generated CSVs, validate relationships, and insert them into MongoDB:
```bash
npm run seed
```

### 4. Start the Server
```bash
npm run dev
```

## API Endpoints

- **Health Check:** `GET /health`
- **Dashboard Metrics:** `GET /api/v1/dashboard`
- **Sections:** `GET/POST /api/v1/sections`, `GET/PATCH /api/v1/sections/:sectionId`
- **Assets:** `GET/POST /api/v1/assets`, `GET/PATCH /api/v1/assets/:assetId`
- **Tasks:** `GET/POST /api/v1/tasks`, `GET/PATCH /api/v1/tasks/:taskId`
- **Trains:** `GET/POST /api/v1/trains`, `GET/PATCH /api/v1/trains/:trainId`
- **Blocks:** `GET/POST /api/v1/blocks`, `GET/PATCH /api/v1/blocks/:blockId`
- **Resources:** `GET/POST /api/v1/resources`, `GET/PATCH /api/v1/resources/:resourceId`

### Pagination
Lists are paginated by default. Use `?page=1&pageSize=20`.

### Filters
For example, to list pending Engineering tasks:
`GET /api/v1/tasks?department=Engineering&status=PENDING`

## Testing
Run the Vitest test suite:
```bash
npm test
```


## Phase 4: AI Maintenance Risk Prediction Engine
Phase 4 introduces a Random Forest Machine Learning model built using Python's \scikit-learn\.
- Generates 5,000 synthetic maintenance records.
- Predicts the probability of asset failure within 30 days.
- Extracts feature drivers to provide explainable risk scores.
- Node.js integrates with the Python ML process via child_process I/O.
- The AI risk score modifies task priority, influencing the CP-SAT optimizer seamlessly while deterministic Safety Shields enforce constraints.
