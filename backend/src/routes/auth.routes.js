import { Router } from "express";
import {
  registerValidator,
  loginValidator,
} from "../validators/auth.validation.js";
import { register, verifyEmail ,login , getMe} from "../controllers/auth.controller.js";
import { authUser } from "../middlewares/auth.middleware.js";

const authRouter = Router();


/**
 * 
 * @route POST /register
 * @desc Register a new user
 * @access Public
 * @body {username, email, password} req
 */
authRouter.post("/register", registerValidator, register);

/**
 * 
 * @route POST /verify-email
 * @desc Verify user's email
 * @access Public
 * @body { token } req
 */
authRouter.get("/verify-email",verifyEmail);

/**
 * 
 * @route POST /login
 * @desc Login a user
 * @access Public
 * @body { email, password} req
 */
authRouter.post("/login", loginValidator,login);

/**
 * 
 * @route GET /get-me
 * @desc get data of logged in user
 * @access Public
 * @body 
 */
authRouter.get("/get-me", authUser, getMe);

export default authRouter;
