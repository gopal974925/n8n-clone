import { ChatAnthropic } from "@langchain/anthropic";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";
import { interpolate } from "@/modules/engine/lib/template";

/** AI node — OpenAI, Claude, or Gemini via if/else (no factory) */
export async function runAI(config: any, item: any) {
  const prompt = interpolate(config.prompt ?? "", item);
  const provider = config.provider ?? "openai";

  let res;

  if (provider === "openai") {
    const model = new ChatOpenAI({ apiKey: process.env.OPENAI_API_KEY });
    res = await model.invoke(prompt);
  } else if (provider === "claude") {
    const model = new ChatAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    res = await model.invoke(prompt);
  } else {
    const model = new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    });
    res = await model.invoke(prompt);
  }

  const content =
    typeof res.content === "string" ? res.content : JSON.stringify(res.content);

  return { ...item, summary: content, response: content };
}
