// Esimerkki agentista, joka käyttää valittua LLM:ää (OpenAI, Anthropic, Gemini)
import { OpenAIAgent } from "./openai-agent";
import { AnthropicAgent } from "./anthropic-agent";
import { GeminiAgent } from "./gemini-agent";

type LLMProvider = "openai" | "anthropic" | "gemini";

export class ComponentGeneratorAgent {
  private provider: LLMProvider = (process.env.LLM_PROVIDER as LLMProvider) ?? "openai";
  private openai = new OpenAIAgent();
  private anthropic = new AnthropicAgent();
  private gemini = new GeminiAgent();

  async generateFromDescription(description: string) {
    const prompt = `Generoi React-komponentti, testit ja story seuraavasta kuvauksesta: ${description}`;
    let out = "";
    if (this.provider === "openai") out = await this.openai.complete(prompt);
    else if (this.provider === "anthropic") out = await this.anthropic.complete(prompt);
    else if (this.provider === "gemini") out = await this.gemini.complete(prompt);
    // Parsinta/erottelu out -> { component, tests, story, explanation }
    return {
      component: out, // TODO: erottele komponentti, testit, story
      tests: "",      // TODO: erottele testit
      story: "",      // TODO: erottele story
      explanation: "Generoitu valitulla LLM-agentilla.",
    };
  }
}