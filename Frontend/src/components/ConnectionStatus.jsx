export default function ConnectionStatus({ status }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
      <h2 className="text-lg font-semibold">Connection Status</h2>
      <div>
        <p>Cartesia: <span className={`font-bold ${status.cartesia === "Connected" ? "text-green-600" : "text-red-600"}`}>{status.cartesia}</span></p>
        <p>TeleCMI: <span className={`font-bold ${status.telecmi === "Connected" ? "text-green-600" : "text-red-600"}`}>{status.telecmi}</span></p>
      </div>
    </div>
  );
}
