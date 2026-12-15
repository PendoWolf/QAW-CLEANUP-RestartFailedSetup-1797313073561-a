import * as pendo from "pendo-server-sdk";
import { createApp } from "./app.js";

// Pendo Agent Analytics: patches the Anthropic client so the Tripwise Assistant's turns are recorded.
// Set PENDO_DISABLED=true in the environment to turn it off.
pendo.init({
  apiKey: "13217845-7bf4-4be2-befd-9060b9b2950f",
  agentId: "BtvbZ2uYRSmYbdE2mRNq6ms9-ks",
  endpoint: "https://app.pendo-dev.pendo-dev.com",
  autoPatch: true,
});

const port = Number(process.env.PORT) || 3001;
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

const server = createApp(corsOrigin).listen(port, () => {
  console.log(`Tripwise API on port ${port}, allowing ${corsOrigin}`);
});

// Send Pendo's buffered events before the process exits.
async function stop(): Promise<void> {
  server.close();
  await pendo.shutdown();
  process.exit(0);
}
process.on("SIGINT", () => void stop());
process.on("SIGTERM", () => void stop());
