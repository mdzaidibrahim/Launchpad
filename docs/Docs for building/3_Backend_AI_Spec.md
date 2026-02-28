# Backend and AI Specification

## 1. Technologies
- Next.js 14 API Routes (`src/app/api/...`)
- Vercel AI SDK (`ai` module)
- Official SDKs: `@google/generative-ai`, `@groq/groq-sdk`, `openai` (for DeepSeek/NVIDIA compat)

## 2. API Endpoints

### `POST /api/evaluate`
This endpoint orchestrates the multi-agent panel evaluation.

**Request Payload:**
```json
{
  "messages": [
    { "role": "user", "content": "I want to launch..." }
  ],
  "tokenParams": {
    "name": "SuperToken",
    "symbol": "SUP",
    "supply": 1000000,
    "buyTax": 200, // 2% 
    "sellTax": 200
  }
}
```

**Execution Flow:**
Inside the route, execute 3 parallel requests using `Promise.all`:
1. **Economist Evaluation (Gemini)**:
   - System Prompt: Focus on supply, vesting, utilities, and tokenomics sustainability. Return a strict JSON containing `dialogue` and `approval_score`.
2. **Auditor Evaluation (DeepSeek V3 / NVIDIA):**
   - System Prompt: Focus on smart contract vulnerabilities, excessive dev supply, and rug-pull risks. Return strict JSON.
3. **Degen Evaluation (Groq / Llama 3):**
   - System Prompt: Focus on meme potential, community hype, market cap, and narrative. Return strict JSON.

**Response Payload:**
```json
{
  "evaluations": [
    {
      "agent": "economist",
      "dialogue": "A 2% tax is reasonable, but what is your vesting schedule?",
      "score": 60
    },
    {
      "agent": "auditor",
      "dialogue": "The high supply allocation to the team wallet is a red flag.",
      "score": 40
    },
    {
      "agent": "degen",
      "dialogue": "Based AF! Utility tokens are the narrative right now. SEND IT!",
      "score": 90
    }
  ],
  "average_score": 63.3
}
```

## 3. Prompt Engineering Guidelines
Each model must be strictly coerced to output valid JSON. 
- Use the Vercel AI SDK `generateObject` function if exact JSON schema enforcement is needed.
- If using standard text generation, append: `"You MUST output ONLY a valid JSON object with the keys 'dialogue' (string) and 'approval_score' (integer 0-100). Do not include markdown codeblocks or any standard conversational text."`
