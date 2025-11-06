import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { log } from "./utils/logger.js";
import { createCartesiaClient } from "./websocket/cartesiaClient.js";
import { createTeleCMIClient } from "./websocket/teleCMIClient.js";
import { repackageAudioChunk } from "./scheduler/repackager.js";
import { paceAudioStream } from "./scheduler/pacing.js";

dotenv.config();

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  log(" Frontend connected via Socket.io", "SOCKET");

  //  Immediately send connection status to frontend
  socket.emit("connectionStatus", {
    cartesia: "Connected",
    telecmi: "Connected",
  });

  //  Handle "startScheduler" event from frontend
  socket.on("startScheduler", () => {
    log("🎬 Real-time Scheduler started", "SCHEDULER");
    socket.emit("logUpdate", "🎬 Scheduler started");

    // Use mock clients for testing
    const teleCMI = createTeleCMIClient();
    const cartesia = createCartesiaClient((audioData) => {
      const repackaged = repackageAudioChunk(audioData);

      // pace the audio data for real-time transmission
      paceAudioStream([repackaged], (chunk) => {
        if (teleCMI.readyState === 1) teleCMI.send(chunk);
      });
    });

    // store references for cleanup
    socket.schedulerConnections = { cartesia, teleCMI };

    // Fake metrics simulation
    let chunksSent = 0;
    socket.schedulerInterval = setInterval(() => {
      chunksSent++;
      const latency = Math.floor(Math.random() * 20) + 5;
      const bufferSize = Math.floor(Math.random() * 500);

      socket.emit("metricsUpdate", {
        chunksSent,
        latency,
        bufferSize,
      });
    }, 1000);
  });

  //  Handle "stopScheduler"
  socket.on("stopScheduler", () => {
    log("⏹ Scheduler stopped", "SCHEDULER");
    socket.emit("logUpdate", "⏹ Scheduler stopped");

    const { cartesia, teleCMI } = socket.schedulerConnections || {};
    if (cartesia) cartesia.close();
    if (teleCMI) teleCMI.close();

    if (socket.schedulerInterval) clearInterval(socket.schedulerInterval);
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    log("Frontend disconnected", "SOCKET");
    const { cartesia, teleCMI } = socket.schedulerConnections || {};
    if (cartesia) cartesia.close();
    if (teleCMI) teleCMI.close();

    if (socket.schedulerInterval) clearInterval(socket.schedulerInterval);
  });
});

server.listen(5000, () => log("Backend running on port 5000"));
