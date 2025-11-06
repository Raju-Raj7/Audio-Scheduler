import { useState, useEffect } from "react";
import io from "socket.io-client";
import ConnectionStatus from "../components/ConnectionStatus";
import MetricsCard from "../components/MetricsCard";
import ControlPanel from "../components/ControlPanel";

// ✅ persistent socket instance
const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 2000,
});

export default function Dashboard() {
  const [status, setStatus] = useState({
    cartesia: "Disconnected",
    telecmi: "Disconnected",
  });
  const [metrics, setMetrics] = useState({
    chunksSent: 0,
    latency: 0,
    bufferSize: 0,
  });
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    socket.on("connect", () => {
      console.log(" Connected to backend");
    });

    socket.on("connectionStatus", (data) => {
      console.log("Received connectionStatus:", data);
      setStatus(data);
    });

    socket.on("metricsUpdate", (data) => {
      setMetrics(data);
      setLogs((prev) => [
        `Chunk ${data.chunksSent} sent | Latency: ${data.latency}ms | Buffer: ${data.bufferSize}`,
        ...prev,
      ].slice(0, 10));
    });

    socket.on("logUpdate", (msg) => {
      setLogs((prev) => [msg, ...prev].slice(0, 10));
    });

    socket.on("disconnect", (reason) => {
      console.log(" Disconnected:", reason);
      setStatus({
        cartesia: "Disconnected",
        telecmi: "Disconnected",
      });
    });

    socket.on("connect_error", (err) => {
      console.error(" Connection error:", err.message);
    });

    //  DO NOT disconnect socket on unmount (keeps alive during dev)
    // return () => socket.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        🎙 Real-Time Audio Scheduler Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <ConnectionStatus status={status} />
        <MetricsCard metrics={metrics} />
      </div>

      <ControlPanel
        onStart={() => socket.emit("startScheduler")}
        onStop={() => socket.emit("stopScheduler")}
      />

      <div className="bg-white p-4 rounded-xl shadow mt-6">
        <h2 className="text-lg font-semibold mb-2">📜 Logs</h2>
        <div className="h-64 overflow-y-scroll border rounded-lg p-2 bg-gray-50">
          <ul className="space-y-1 text-sm text-gray-700">
            {logs.map((log, idx) => (
              <li key={idx}>• {log}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
