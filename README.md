# 🎙 Real-Time Audio Scheduler Dashboard

A **real-time monitoring dashboard** that simulates an end-to-end **audio streaming scheduler** between two WebSocket services — Cartesia (TTS) and TeleCMI.  
Built using **React (Vite)** for the frontend and **Node.js (Express + Socket.io)** for the backend.

---

## 🚀 Features

✅ Real-time **connection status** monitoring (Cartesia & TeleCMI)  
✅ Start/Stop **scheduler control** from frontend  
✅ Live **metrics update** — chunks sent, latency, buffer size  
✅ Dynamic **log feed** for streaming activity  
✅ Mock WebSocket simulation for local testing (no API keys required)  
✅ Clean and responsive **dashboard UI** built with **Tailwind CSS**

---

## 🏗️ Tech Stack

### 🖥️ Frontend
- React (Vite)
- Tailwind CSS
- Socket.io Client

### ⚙️ Backend
- Node.js + Express
- Socket.io
- dotenv (for environment variables)
- Modular architecture (websocket, scheduler, utils)

---

## 📁 Folder Structure

real-time-audio-scheduler/
│
├── Backend/
│ ├── src/
│ │ ├── index.js # Main backend entry point
│ │ ├── config.js # Configuration file
│ │ ├── websocket/
│ │ │ ├── cartesiaClient.js # Mock Cartesia (audio input simulation)
│ │ │ ├── teleCMIClient.js # Mock TeleCMI (audio output simulation)
│ │ ├── scheduler/
│ │ │ ├── repackager.js # Repackages/splits audio chunks
│ │ │ ├── pacing.js # Sends chunks in real-time intervals
│ │ └── utils/logger.js # Logging and error handling
│ │
│ ├── .env # Environment variables
│ ├── package.json # Backend dependencies
│ └── README.md
│
├── Frontend/
│ ├── src/
│ │ ├── pages/
│ │ │ └── Dashboard.jsx # Main dashboard page
│ │ ├── components/
│ │ │ ├── ConnectionStatus.jsx # Connection status (Cartesia/TeleCMI)
│ │ │ ├── MetricsCard.jsx # Live metrics UI
│ │ │ ├── ControlPanel.jsx # Start/Stop scheduler buttons
│ │ │ └── LogPanel.jsx # Display of logs
│ │ ├── App.jsx
│ │ └── main.jsx
│ │
│ ├── index.html
│ ├── package.json # Frontend dependencies
│ ├── tailwind.config.js
│ ├── postcss.config.js
│ ├── vite.config.js
│ └── README.md
│
└── README.md # Root project documentation



---

## ⚙️ Installation & Setup Guide

Follow these steps carefully to set up and run the project locally 👇


### 🧩 Step 1 — Clone the Repository

```bash
git clone https://github.com/<your-username>/real-time-audio-scheduler.git
cd real-time-audio-scheduler
```

### 🧩 Step 2 — Install Backend Dependencies

Navigate to the `Backend` directory and install the dependencies:

```bash
cd Backend
npm ci
```

### 🧩 Step 3 — Set Up Environment Variables

Create a `.env` file in the `Backend` directory by copying the example file:

```bash
cp .env.example .env
```

Edit the `.env` file to configure your environment variables, such as `PORT`, `DATABASE_URL`, `AUDIO_STORAGE_PATH`, and `LOG_LEVEL`.


### 🧩 Step 4 — Run the Backend Server

Start the backend server using the following command:

```bash
npm run start
```

Alternatively, use your preferred development script, such as `npm run dev`, if it is defined in the `package.json`.

---

# audio-scheduler

A lightweight service to schedule and play/process audio tasks (recordings, announcements, timed playback).

## Quick overview
- Backend: Node.js (see Backend/package.json)
- Purpose: schedule audio playback/jobs and manage them via CLI or HTTP API
- Location: d:\audio-scheduler

## Prerequisites
- Git
- Node.js 16+ (or the version your project requires)
- npm or yarn
- Optional: Docker & Docker Compose

## install Dependencies (Backend)
The Backend's package.json lists these runtime dependencies:
- cors: ^2.8.5
- dotenv: ^17.2.3
- express: ^5.1.0
- socket.io: ^4.8.1
- ws: ^8.18.3

(These are defined in Backend/package.json — update versions there if needed.)

## Installation (Backend)
1. Clone and enter repo
   git clone <repo-url>
   cd d:\audio-scheduler

2. Install Backend dependencies
   cd Backend
   npm ci
   # or, if you prefer:
   npm install

3. Create environment file
   cp .env.example .env
   # Edit .env and set:
   # PORT=5000
   # AUDIO_STORAGE_PATH=./data/audio
   # LOG_LEVEL=info

4. Run Backend (development)
   npm run start
   # or use your dev script, e.g. `npm run dev` if defined


