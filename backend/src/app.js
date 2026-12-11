import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import morgan from "morgan"
import cors from "cors"
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"))
app.use(cors({
  origin:"http://localhost:5173",
  credentials: true
}))
app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.status(200).json({ status: "Server is running" });
});

export default app;
