import { ChatGoogle } from "@langchain/google";
import { response } from "express";

const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.Gemini_API_KEY,
});

export async function testAi() {
  model.invoke("what else i can build with your this model just reply in bullet points")
  .then((response)=>{
      console.log(response.text)
  })
}
