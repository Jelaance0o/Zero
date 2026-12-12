import {ChatGoogleGenerativeAI} from "@langchain/google-genai"
import { ChatGroq } from "@langchain/groq";
import { response } from "express";
import { HumanMessage } from "@langchain/core/messages";

const geminiModel = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

const groqModel = new ChatGroq({
  model: "openai/gpt-oss-20",
  apiKey:process.env.GROQ_API_KEY
});

export async function generateResponse(message) {
  const response = await geminiModel.invoke([new HumanMessage(message)]);

  return response.text
}

export async function generateChatTitle(message){

}