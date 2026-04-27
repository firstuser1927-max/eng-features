import { Anthropic } from "@anthropic-ai/sdk";

/**
 * Anthropic client configuration
 * Uses claude-haiku-3-5-20251001 for cost efficiency
 */
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const ANTHROPIC_MODEL = "claude-haiku-3-5-20251001";
export const MAX_TOKENS = 1000;
