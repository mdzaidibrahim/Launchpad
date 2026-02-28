import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';
import { NextResponse } from 'next/server';

// Ensure the API key is passed appropriately
const google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY || 'dummy_key',
});

// Zod schema for the agent's expected response
const agentResponseSchema = z.object({
    dialogue: z.string().describe("Your conversational response or argument directed at the user."),
    approval_score: z.number().min(0).max(100).describe("Integer from 0 to 100 representing how much you approve of the user's pitch based on your expertise. 100 means they fully defended their tokenomics."),
    recommended_plu_months: z.number().min(0).max(48).describe("The strict number of months (e.g., 6, 12, 24) the team liquidity should be locked in the PLU contract, based on your evaluation."),
    recommended_amm_liquidity_percent: z.number().min(10).max(100).describe("The percentage of raised funds or initial supply that must be locked in the AMM liquidity pool (e.g. 50 to 100).")
});

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        // We only take the last 6 messages to save context limit and stay focused on recent points
        const recentMessages = messages.slice(-6);
        const chatContext = recentMessages.map((m: any) => `${m.role}: ${m.content}`).join("\n\n");

        const basePrompt = `
You are evaluating a token launch pitch within the "Socratic Shark Tank" Web3 launchpad.
The user wants to launch their token on the opBNB chain, but they must convince the AI panel of sharks first.

Here is the recent chat history:
${chatContext}

----
Instructions:
Read the user's latest argument and respond from your designated Persona.
You MUST provide a strictly valid JSON response matching the required schema.
Evaluate the latest user input and output a 'dialogue' string and an 'approval_score' between 0 and 100.
Do NOT output anything else.
    `.trim();

        // Fire 3 simultaneous API calls to different instances of Gemini configured with different system prompts
        const geminiModel = google("gemini-1.5-pro");

        const [economistRes, auditorRes, degenRes] = await Promise.all([
            // Economist
            generateObject({
                model: geminiModel,
                schema: agentResponseSchema,
                prompt: `${basePrompt}\n\nPersona: You are The Economist Agent. Speak professionally. Ask strict, analytical questions about their token's vesting schedule, total supply, inflation, and utility. Evaluate if their economic model is sustainable. Challenge their logic.`
            }).catch(e => ({ object: { dialogue: "Error evaluating economics: " + e.message, approval_score: 50, recommended_plu_months: 12, recommended_amm_liquidity_percent: 50 } })),

            // Auditor
            generateObject({
                model: geminiModel,
                schema: agentResponseSchema,
                prompt: `${basePrompt}\n\nPersona: You are The Auditor Agent. Speak skeptically. Look aggressively for security flaws, rug-pull risks, or excessive developer taxes in the pitch. Tell the user if the smart contract logic would be unsafe for buyers.`
            }).catch(e => ({ object: { dialogue: "Error checking security: " + e.message, approval_score: 50, recommended_plu_months: 12, recommended_amm_liquidity_percent: 50 } })),

            // Degen
            generateObject({
                model: geminiModel,
                schema: agentResponseSchema,
                prompt: `${basePrompt}\n\nPersona: You are The Degen Agent. You talk strictly in crypto Twitter slang (WAGMI, based, anon, plebs). Evaluate the token's meme potential, community hype, narrative, and liquidity pumpability.`
            }).catch(e => ({ object: { dialogue: "Error tracking hype: " + e.message, approval_score: 50, recommended_plu_months: 12, recommended_amm_liquidity_percent: 50 } })),
        ]);

        const evaluations = [
            {
                agent: "economist",
                dialogue: economistRes.object.dialogue,
                score: economistRes.object.approval_score,
                plu: economistRes.object.recommended_plu_months,
                amm: economistRes.object.recommended_amm_liquidity_percent
            },
            {
                agent: "auditor",
                dialogue: auditorRes.object.dialogue,
                score: auditorRes.object.approval_score,
                plu: auditorRes.object.recommended_plu_months,
                amm: auditorRes.object.recommended_amm_liquidity_percent
            },
            {
                agent: "degen",
                dialogue: degenRes.object.dialogue,
                score: degenRes.object.approval_score,
                plu: degenRes.object.recommended_plu_months,
                amm: degenRes.object.recommended_amm_liquidity_percent
            },
        ];

        return NextResponse.json({ evaluations });
    } catch (error: any) {
        console.error("Agent route error", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
