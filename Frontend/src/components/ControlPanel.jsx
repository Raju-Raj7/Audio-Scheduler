export default function ControlPanel({ onStart, onStop }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex gap-4">
      <button
        onClick={onStart}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium"
      >
        ▶️ Start Scheduler
      </button>
      <button
        onClick={onStop}
        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium"
      >
        ⏹ Stop Scheduler
      </button>
    </div>
  );
}
