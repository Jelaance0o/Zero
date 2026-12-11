import "dotenv/config"
import app from "./src/app.js";
import { connectDB } from "./src/config/database.js";
import { testAi } from "./src/services/ai.service.js";
const port = process.env.PORT || 3000;

connectDB().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exit(1);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  // testAi()
});