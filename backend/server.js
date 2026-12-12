import "dotenv/config"
import app from "./src/app.js";
import { connectDB } from "./src/config/database.js";
import { testAi } from "./src/services/ai.service.js";
const port = process.env.PORT || 8000;
import http from "http"
import { initSocket } from "./src/sockets/server.socket.js";

const httpServer = http.createServer(app)

initSocket(httpServer)

connectDB().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exit(1);
});

httpServer.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  // testAi()
});