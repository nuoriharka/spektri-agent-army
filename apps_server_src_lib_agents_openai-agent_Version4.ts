import { OpenAI } from "openai";

export class OpenAIAgent {
  private client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  async complete(prompt: string): Promise<string> {
    const response = await this.client.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1200,
      temperature: 0.3,
    });
    return response.choices[0]?.message?.content ?? "";
  }
}