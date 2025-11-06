import { log } from "../utils/logger.js";

export const createCartesiaClient = (onAudioData) => {
  log("Using Mock Cartesia WebSocket (for local testing)", "CARTESIA");

  // Simulate receiving fake audio chunks
  const interval = setInterval(() => {
    const fakeChunk = Buffer.from("FAKEAUDIOCHUNK_" + Date.now());
    onAudioData(fakeChunk);
  }, 1000);

  return {
    close: () => {
      clearInterval(interval);
      log("Mock Cartesia WebSocket closed", "CARTESIA");
    },
  };
};
