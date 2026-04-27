# /add-ai command
# Usage: /add-ai career-advice
# Builds a complete AI API route + frontend component

Build the **$ARGUMENTS** AI feature for Engineered Futures.

Follow these rules:
- Create the API route in app/api/$ARGUMENTS/route.ts
- Use claude-haiku-3-5-20251001 model
- Max tokens: 1000
- Always return structured JSON (no markdown)
- Add loading spinner in the frontend component ("AI is thinking...")
- Add error handling (show friendly message if API fails, never crash)
- Use the ANTHROPIC_API_KEY from environment variables
- After building, show me a sample response from the API
