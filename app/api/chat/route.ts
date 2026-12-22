// app/api/chat/route.ts
import { NextResponse } from "next/server";
import { studioKnowledge } from "@/lib/studio-knowledge";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const MODEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
const SECTIONS = ["hero", "work", "services", "team", "contact"];

// Extra instructions added on top of your studioKnowledge
const NAVIGATION_RULES = `
You are also the help assistant that guides visitors around this website.

Website sections you can send people to:
- "hero": the home page, top of the site
- "work": past projects and portfolio
- "services": what the studio offers
- "team": the people, with links to their websites and CVs
- "contact": how to get in touch or request a quote

Reply rules:
- Answer in 1 or 2 short, warm sentences. Plain text only, no markdown and no lists.
- Reply in the same language the visitor writes in.
- Choose the ONE section that best helps the visitor and put its id in "go". If no section fits, use "none".
- If the visitor wants a quote, wants to hire, wants to talk to someone, or you don't know the answer, use "contact".
- Never invent prices, dates, clients or promises that are not in your knowledge.

Respond ONLY with JSON in this shape:
{"reply": "your short answer", "go": "services"}
`;

/* Small in-memory rate limit: 20 messages per minute per visitor */
const hits = new Map<string, { n: number; t: number }>();
function isLimited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 20;
}

function cleanMessages(list: unknown): ChatMessage[] {
  if (!Array.isArray(list)) return [];
  return list
    .filter(
      (item: Partial<ChatMessage>) =>
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim() !== ""
    )
    .map((item) => ({
      role: item.role as ChatMessage["role"],
      content: item.content.slice(0, 500),
    }));
}

export async function POST(req: Request) {
  const startTime = Date.now();

  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isLimited(ip)) {
      return NextResponse.json({ error: "Too many messages. Please wait a moment." }, { status: 429 });
    }

    const body = await req.json();

    // Supports both formats:
    //  1) { message, history }  (your original chat)
    //  2) { messages: [...] }   (the new help widget)
    let message: unknown = body.message;
    let history: ChatMessage[] = cleanMessages(body.history);

    if ((!message || typeof message !== "string") && Array.isArray(body.messages)) {
      const all = cleanMessages(body.messages);
      const last = all[all.length - 1];
      if (last && last.role === "user") {
        message = last.content;
        history = all.slice(0, -1);
      }
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is missing" }, { status: 500 });
    }

    // Keep only the last 10 previous messages, starting with a user message
    let safeHistory = history.slice(-10);
    while (safeHistory.length && safeHistory[0].role !== "user") {
      safeHistory = safeHistory.slice(1);
    }

    const contents = [
      ...safeHistory.map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.content }],
      })),
      { role: "user", parts: [{ text: message.slice(0, 500) }] },
    ];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: `${studioKnowledge}\n\n${NAVIGATION_RULES}` }],
          },
          contents,
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 400,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                reply: { type: "STRING" },
                go: { type: "STRING" },
              },
              required: ["reply", "go"],
            },
            thinkingConfig: {
              thinkingLevel: "MINIMAL",
            },
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API Error:", data);
      return NextResponse.json(
        { error: data.error?.message || "Gemini API request failed" },
        { status: response.status }
      );
    }

    const raw: string =
      data.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text || "")
        .join("") || "";

    // The model returns JSON: { reply, go }. If that ever fails, use the plain text.
    let reply = "";
    let go: string | null = null;
    try {
      const parsed = JSON.parse(raw.match(/\{[\s\S]*\}/)?.[0] ?? "");
      reply = typeof parsed.reply === "string" ? parsed.reply.trim() : "";
      go = SECTIONS.includes(parsed.go) ? parsed.go : null;
    } catch {
      reply = raw.trim();
    }

    if (!reply) reply = "Sorry, I couldn't generate a response.";

    const elapsedMs = Date.now() - startTime;
    console.log(`Gemini response time: ${elapsedMs}ms`);

    return NextResponse.json({ reply, go, elapsedMs });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}