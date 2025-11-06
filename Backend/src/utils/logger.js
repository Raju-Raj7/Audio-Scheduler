export function log(msg, context = "") {
  console.log(`[${new Date().toISOString()}] ${context} ${msg}`);
}
