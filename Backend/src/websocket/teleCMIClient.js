import { log } from "../utils/logger.js";

export const createTeleCMIClient = () => {
  log("Using Mock TeleCMI WebSocket (for local testing)", "TELECMI");

  return {
    readyState: 1,
    send: (chunk) => {
      log(`Mock TeleCMI received audio chunk (${chunk.length} bytes)`, "TELECMI");
    },
    close: () => {
      log("Mock TeleCMI WebSocket closed", "TELECMI");
    },
  };
};
