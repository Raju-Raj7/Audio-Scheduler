export default function MetricsCard({ metrics }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-2">Metrics</h2>
      <p>Chunks Sent: <span className="font-bold">{metrics.chunksSent}</span></p>
      <p>Latency: <span className="font-bold">{metrics.latency} ms</span></p>
      <p>Buffer Size: <span className="font-bold">{metrics.bufferSize}</span></p>
    </div>
  );
}
