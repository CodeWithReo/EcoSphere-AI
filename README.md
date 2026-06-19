# 🌿 Carbon Footprint Awareness & Calibration Platform

An award-winning, fully interactive full-stack responsive web application designed to measure, analyze, and offset carbon emissions dynamically. Fueled by real-time calculation models, automated feedback, and gamified reward mechanics, the platform delivers high-fidelity tracking with visual sophistication.

---

## 🗺️ System & User Journey Flowchart

```mermaid
graph TD
    %% Styling
    classDef default fill:#1e293b,stroke:#334155,stroke-width:2px,color:#f8fafc;
    classDef startEnd fill:#064e3b,stroke:#10b981,stroke-width:2px,color:#34d399;
    classDef process fill:#0f172a,stroke:#4b5563,stroke-width:1.5px,color:#e2e8f0;
    classDef decision fill:#311005,stroke:#f97316,stroke-width:1.5px,color:#fdba74;
    
    A([🌐 Visitor Lands on App]) --> B{🔐 User Authenticated?}
    
    %% Authentication Layer
    B -- No / Sign Up --> C[🔑 Registration Phase]
    B -- Yes / Cached Session --> D{📁 Profile Seeded?}
    
    C --> E[👤 First-Time Login]
    E --> F[🎯 Step Onboarding Wizard]
    
    %% Profile & Personalization Database
    D -- No Profile Found --> F
    D -- Profile Exists --> H[📊 Enter Dashboard]
    
    %% Onboarding Operations
    F -->|Collect Multi-Factor Factors| G[🌱 Generate Custom Baselines]
    G -->|Store Securely by User ID| H
    
    %% Core Feature Engine
    H --> I[📥 Log Activity]
    H --> J[💬 AI Eco Advisor]
    H --> K[📉 Savings Outlook]
    H --> L[🔍 Scan Receipts]
    H --> M[🏆 Badges & Trophies]
    
    %% Interactivity Loops
    I -->|Calculate real CO2e| N[📈 Live Environmental Metrics]
    J -->|Server-Side Gemini Pipeline| O[💡 Proactive Savings Coach]
    L -->|Intelligent OCR Vision| I
    
    %% Class Links
    class A,B startEnd;
    class D,B decision;
    class F,G,N,O process;
```

### 🛰️ Functional Architecture Schema
```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                            REACT CLIENT APPLICATION                         │
│                                                                             │
│   ┌────────────────────┐   ┌────────────────────┐   ┌────────────────────┐  │
│   │   Landing & Auth   │   │ Onboarding Wizard  │   │  Core Dashboard    │  │
│   │  Secure demo creds │ ──>  Baseline factors  │ ──> Fluid analytics &  │  │
│   │   & session loss   │   │  personalized data │   │ charts (Recharts)  │  │
│   └────────────────────┘   └────────────────────┘   └────────────────────┘  │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ Real-time JSON data
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EXPRESS + VITE NODE BACKEND                         │
│                                                                             │
│   ┌────────────────────┐   ┌────────────────────┐   ┌────────────────────┐  │
│   │   Vite HMR/SPA     │   │     API Routing    │   │ Gemini integration │  │
│   │  Middleware Serve  │   │   Server Proxies   │   │ SDK Secure Keys    │  │
│   └────────────────────┘   └────────────────────┘   └────────────────────┘  │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ Durable sync
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                       LOCALSTORAGE PERSISTENCE ENGINE                       │
│                                                                             │
│   - eco_user_session   [User state, active credentials tracking]            │
│   - eco_profile_email  [Precision footprint recalibration matrix]          │
│   - eco_carbon_logs_email [Historical activity logs and values]             │
│   - eco_points_email   [Dynamic gamified high-score systems]                │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## ✨ Primary Capabilities & Key Features

### 1. 📂 Persistent Footprint Calibration & Profile Sync
*   **Intelligent Profile Safeguards**: Users can login securely with their email and password. Any data modifications or onboarding responses are preserved exactly as configured under unique indexed namespaces.
*   **Dynamic Re-Calibration**: Users can update details through the live "Re-calibrate profile" wizard anytime without corrupting historical points or logs.

### 2. 📊 Dynamic Live Tracking Dashboard
*   **Precision Conversions**: Evaluates daily user actions across sub-categories (Transport, Energy, Food, Waste) and maps them into real carbon equivalents ($\text{CO}_2\text{e}$).
*   **Interactive Graphics**: Leverages fully responsive `recharts` visual timelines showing real-time carbon offsets, streak tracking, and live indicators.

### 3. 💬 Intelligent Gemini Eco Coach
*   Providing lightning-fast context-aware suggestions for household savings, appliance efficiencies, and low-footprint transit options.

### 4. 🥇 Gamified Green Achievements & Social Challenges
*   **Trophy Cabinet**: Tracks visual badge states like *Eco Pedaler*, *Wrap Warrior*, *Power Guardian*, and *Footprint Clipper* corresponding to real metrics achievement.
*   **Community Projects**: Create and share eco goals, log home upgrades with zero alert disruptions, and progress towards higher certification bounds.

---

## 🛠️ Technological Stack

*   **Frontend Library**: React 18+ with TypeScript (configured for static bundler compilation).
*   **Layout & Styling**: Tailwind CSS utilizing global customizable theme attributes, responsive layouts, and modern typography properties for supreme display density.
*   **Interface Typographies**: *Plus Jakarta Sans* (Sleek Display Sans) & *JetBrains Mono* (High-precision monospace stats tracking).
*   **Visualizations & Graphs**: Recharts framework driven by custom responsive aspect ratios.
*   **Backend Server**: Express custom server dynamically integrated via compiler-managed single-file outputs for streamlined production execution.

---

## 🏃 Local Development

Ensure Node.js is installed on your local environment, then execute standard packaging workflows:

```bash
# 1. Install precise workspace parameters
npm install

# 2. Boot up the high-performance local dev server
npm run dev

# 3. Create optimized, production-grade outputs
npm run build

# 4. Spin up the production-ready server instance
npm run start
```
