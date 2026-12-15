import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";

const geminiModel = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

const groqModel = new ChatGroq({
  model: "openai/gpt-oss-20b",
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateResponse(messages) {

  const response = await 
  geminiModel.invoke(messages.map((msg) => {
      if (msg.role == "user") {
        return new HumanMessage(msg.content);

      } else if (msg.role == "ai") {
        return new AIMessage(msg.content);
      }
    }),
  );

  return response.text;
}

// Test Groq connection
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateChatTitle(message) {
  const response = await groqModel.invoke([
    new SystemMessage(`You are a helpful assistant that generates concise and relevant titles for chat conversations.
      
      user will provide you a brief summary of the chat, and you will respond with a title that captures the essence of the conversation. The title should be no more than 10 words and should be clear, engaging, and relevant to the content of the chat.`),

    new HumanMessage(
      `Generate a title for the chat conversation based on the following first message: "${message}"`,
    ),
  ]);

  return response.text;
}
