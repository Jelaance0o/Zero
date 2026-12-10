import userModel from "../models/user.model.js";
import { sendEmail } from "../services/mail.service.js";
import jwt from "jsonwebtoken";


export async function register(req, res) {
  const { username, email, password } = req.body;

  const isAlreadyExist = await userModel.findOne({
    $or: [{ email }, { username }],
  });

  if (isAlreadyExist) {
    res.status(400).json({
      message: "user with this email or username already exist",
      success: false,
      err: "user already exist",
    });
  }

  const user = await userModel.create({ username, email, password });

  const emailVerificationToken = jwt.sign(
    {
      email: user.email,
    },
    process.env.JWT_SECRET,
  );

  await sendEmail({
    to: email,
    subject: "Welcome to Perplexity!",
    html: `
        <p>Hi ${username},</p>
        <p>Thank you for registering at <strong>Perplexity</strong>. We're excited to have you on board!</p>
        <p>Please verify Your email address by clicking the link below:</p>
        <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}">Verify Email</a>
        <p>Thank you for registering at <strong>Perplexity</strong>. We're excited to have you on board!</p>

        <p>Best regards,<br>The Perplexity Team</p>
    `,
  });

  res.status(201).json({
    message: "User registered successfully",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

export async function verifyEmail(req, res) {
  const { token } = req.query;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findOne({ email: decoded.email });

    if (!user) {
      res.status(400).json({
        message: "Invalid Token",
        success: false,
        err: "User not found",
      });
    }
    user.verified = true;

    await user.save();

    const html = `<h1>Email Verified Successfully</h1>
  <p>Your email has been verified. You can now log in to your account.</p>
  <a href="http://localhost:3000/login">Go to Login</a>`;

    return res.send(html);
  } catch (error) {
    return res.status(400).json({
      message: "Invalid or expired token",
      success: false,
      err: error.message,
    });
  }
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    res.status(400).json({
      message: "User not found",
      success: false,
      err: "User not found",
    });
  }
  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    res.status(400).json({
      message: "Invalid password",
      success: false,
      err: "Invalid password",
    });
  }
  if(user.verified === false){
    res.status(400).json({
      message: "Please verify your email before logging in",
      success: false,
      err: "Email not verified",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );


  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in successfully",
    success: true,
    user:{
      id: user._id,
      username: user.username,
      email: user.email,  
    }
  });
}


export async function getMe(req, res) {
  const user = await userModel.findById(req.user.id);

  if (!user) {
    res.status(400).json({
      message: "User not found",
      success: false,
      err: "User not found",
    });
  }
  res.status(200).json({
    message: "User fetched successfully",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    }
  });
}



