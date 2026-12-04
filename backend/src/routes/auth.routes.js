import { Router } from "express";
import userModel from "../models/user.model.js";
import { validateRegister } from "../middlewares/auth.validation.js";
import { registerUser } from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post("/register", validateRegister,registerUser );

export default authRouter;
