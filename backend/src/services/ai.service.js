import Groq from "groq-sdk";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
import { serachInternet } from "./internet.service.js";
import { z } from "zod";
import {  AIMessage,  HumanMessage,  SystemMessage,} from "@langchain/core/messages";
import { tool } from "@langchain/core/tools";

import { createAgent } from "langchain";

const geminiModel = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

const groqModel = new ChatGroq({
  model: "openai/gpt-oss-20b",
  apiKey: process.env.GROQ_API_KEY,
});


const getCurrentTime = tool(
  async () => {
    return new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "long",
    });
  },
  {
    name: "getCurrentTime",
    description: "Get the current date and time for a specified timezone.",
    schema: z.object({
      timezone: z.string().describe("IANA timezone, e.g. Asia/Kolkata"),
    }),
  },
);

const serachInternetTool = tool(serachInternet, {
  name: "searchInternet",
  description: "use this tool to get the latest information from the internet.",
  schema: z.object({
    query: z.string().describe("the search query to look up on the internet"),
  }),
});

const agent = createAgent({
  model: geminiModel,
  tools: [serachInternetTool, getCurrentTime],
  systemPrompt: `Use clean Markdown only. Never use HTML tags or escaped HTML. Ensure tables and lists are properly formatted.`,
});

export async function generateResponse(messages) {

  const response = await agent.invoke({
    messages: messages.map((msg) => {
      if (msg.role == "user") {
        return new HumanMessage(msg.content);
      } else if (msg.role == "ai") {
        return new AIMessage(msg.content);
      }
    }),
  });

  return response.messages[response.messages.length - 1].text;
}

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

