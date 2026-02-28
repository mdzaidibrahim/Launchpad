import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';
import { NextResponse } from 'next/server';

// ============================================================
// RATE LIMITER — Protects your wallet from excessive API charges
// ============================================================
const RATE_LIMIT = {
    maxRequestsPerMinute: 5,   // Max 5 chat messages per minute (= 15 Gemini calls)
    maxRequestsPerDay: 100,    // Max 100 chat messages per day (= 300 Gemini calls)
    // At ~$0.0001 per flash-lite call, 300 calls/day ≈ $0.03/day max
};

const rateLimitStore = {
    minuteRequests: [] as number[],
    dayRequests: [] as number[],
};

function checkRateLimit(): { allowed: boolean; message: string } {
    const now = Date.now();
    const oneMinuteAgo = now - 60_000;
    const oneDayAgo = now - 86_400_000;

    // Clean old entries
    rateLimitStore.minuteRequests = rateLimitStore.minuteRequests.filter(t => t > oneMinuteAgo);
    rateLimitStore.dayRequests = rateLimitStore.dayRequests.filter(t => t > oneDayAgo);

    if (rateLimitStore.minuteRequests.length >= RATE_LIMIT.maxRequestsPerMinute) {
        const waitSecs = Math.ceil((rateLimitStore.minuteRequests[0] + 60_000 - now) / 1000);
        return { allowed: false, message: `Too many messages! Slow down. Try again in ${waitSecs} seconds.` };
    }

    if (rateLimitStore.dayRequests.length >= RATE_LIMIT.maxRequestsPerDay) {
        return { allowed: false, message: `Daily limit reached (${RATE_LIMIT.maxRequestsPerDay} messages). Resets in 24 hours. This protects your API billing.` };
    }

    // Record this request
    rateLimitStore.minuteRequests.push(now);
    rateLimitStore.dayRequests.push(now);
    return { allowed: true, message: "" };
}

// ============================================================
// GEMINI SETUP — Using the key with billing enabled for all agents
// TODO: When your other 2 friends enable billing, restore separate keys:
//   googleAuditor  -> GEMINI_API_KEY_AUDITOR
//   googleDegen    -> GEMINI_API_KEY_DEGEN
// ============================================================
const billingKey = process.env.GEMINI_API_KEY_ECONOMIST || 'dummy_key';

const googleEconomist = createGoogleGenerativeAI({ apiKey: billingKey });
const googleAuditor = createGoogleGenerativeAI({ apiKey: billingKey });
const googleDegen = createGoogleGenerativeAI({ apiKey: billingKey });

// Zod schema for the agent's expected response
const agentResponseSchema = z.object({
    dialogue: z.string().describe("Your conversational response or argument directed at the user."),
    approval_score: z.number().min(0).max(100).describe("Integer from 0 to 100 representing how much you approve of the user's pitch based on your expertise. 100 means they fully defended their tokenomics."),
    recommended_plu_months: z.number().min(0).max(48).describe("The strict number of months (e.g., 6, 12, 24) the team liquidity should be locked in the PLU contract, based on your evaluation."),
    recommended_amm_liquidity_percent: z.number().min(10).max(100).describe("The percentage of raised funds or initial supply that must be locked in the AMM liquidity pool (e.g. 50 to 100).")
});

// Helper: delay between calls to avoid burst-hitting rate limits
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function POST(req: Request) {
    try {
        // ── Rate limit check ──
        const rateCheck = checkRateLimit();
        if (!rateCheck.allowed) {
            return NextResponse.json({
                evaluations: [
                    { agent: "economist", dialogue: rateCheck.message, score: 50, plu: 12, amm: 50 },
                    { agent: "auditor", dialogue: rateCheck.message, score: 50, plu: 12, amm: 50 },
                    { agent: "degen", dialogue: rateCheck.message, score: 50, plu: 12, amm: 50 },
                ]
            });
        }

        const { messages } = await req.json();

        // We only take the last 4 messages to save tokens (= save money)
        const recentMessages = messages.slice(-4);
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
Keep your response concise (under 100 words).
Do NOT output anything else.
    `.trim();

        // Use gemini-2.5-flash — cheapest model (~$0.0001 per call)
        const economistModel = googleEconomist("gemini-2.5-flash");
        const auditorModel = googleAuditor("gemini-2.5-flash");
        const degenModel = googleDegen("gemini-2.5-flash");

        // Call agents SEQUENTIALLY with small delays to avoid burst rate limits
        // Each uses a different API key so they don't share quota
        const economistRes = await generateObject({
            model: economistModel,
            schema: agentResponseSchema,
            prompt: `${basePrompt}\n\nPersona: You are The Economist Agent. Speak professionally. Ask strict, analytical questions about their token's vesting schedule, total supply, inflation, and utility. Evaluate if their economic model is sustainable. Challenge their logic. Keep response under 100 words.`
        }).catch(e => ({ object: { dialogue: "The Economist is thinking... (API error: " + e.message.slice(0, 80) + ")", approval_score: 50, recommended_plu_months: 12, recommended_amm_liquidity_percent: 50 } }));

        await delay(500); // Small gap between calls

        const auditorRes = await generateObject({
            model: auditorModel,
            schema: agentResponseSchema,
            prompt: `${basePrompt}\n\nPersona: You are The Auditor Agent. Speak skeptically. Look aggressively for security flaws, rug-pull risks, or excessive developer taxes in the pitch. Tell the user if the smart contract logic would be unsafe for buyers. Keep response under 100 words.`
        }).catch(e => ({ object: { dialogue: "The Auditor is reviewing... (API error: " + e.message.slice(0, 80) + ")", approval_score: 50, recommended_plu_months: 12, recommended_amm_liquidity_percent: 50 } }));

        await delay(500); // Small gap between calls

        const degenRes = await generateObject({
            model: degenModel,
            schema: agentResponseSchema,
            prompt: `${basePrompt}\n\nPersona: You are The Degen Agent. You talk strictly in crypto Twitter slang (WAGMI, based, anon, plebs). Evaluate the token's meme potential, community hype, narrative, and liquidity pumpability. Keep response under 100 words.`
        }).catch(e => ({ object: { dialogue: "The Degen is vibing... (API error: " + e.message.slice(0, 80) + ")", approval_score: 50, recommended_plu_months: 12, recommended_amm_liquidity_percent: 50 } }));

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
