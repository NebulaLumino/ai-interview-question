import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { intervieweeName, intervieweeRole, interviewContext, keyTopics, toughQuestions, additionalContext } = await req.json();

    const systemPrompt = `You are an expert interview strategist and communications specialist. Generate a comprehensive AI Interview Question Set and Interviewee Briefing Document.

Generate EXACTLY 10 questions organized into 3 tiers:

**TIER 1 — OPENING / RAPPORT (Questions 1–3):**
Easy-to-answer, confidence-building questions that ease the interviewee in.

**TIER 2 — CORE / SUBSTANTIVE (Questions 4–7):**
Deeper questions that explore expertise, experience, and key topics in depth. Include follow-up probes for each.

**TIER 3 — TERRITORY / TENSION (Questions 8–10):**
Tough, challenging, or sensitive questions that test composure, values, and critical thinking. Include follow-up probes and "bridging tips" for each.

For each question provide:
- Question text
- Rationale (why this question matters)
- Ideal answer direction
- Key follow-up probe (2–3 options)

Also generate a complete INTERVIEWEE BRIEFING DOCUMENT with:
- Anticipated angles and reporter mindset
- Tough question preparation notes
- Key message anchors (3–5 bullet points to reinforce)
- Bridge phrases to redirect to key messages
- Post-interview guidance

Output in clean markdown format with clear section headers. Be specific and contextual to the provided information.`;

    const userPrompt = `## INTERVIEW DETAILS

**Interviewee:** ${intervieweeName}
**Role / Title:** ${intervieweeRole}
**Interview Context:** ${interviewContext}
**Key Topics to Cover:** ${keyTopics}
**Areas Where Tough Questions Are Expected:** ${toughQuestions}
**Additional Context:** ${additionalContext || "None provided."}

Please generate the full question set and briefing document now.`;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.8,
        max_tokens: 3000,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json({ error: err }, { status: response.status });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result: content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
