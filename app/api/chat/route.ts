
import { NextResponse } from "next/server";
import { studioKnowledge } from "@/lib/studio-knowledge";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(req: Request) {
  const startTime = Date.now();

  try {
    const body = await req.json();
    const { message, history = [] } = body;
    // const { message, history = [] } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing" },
        { status: 500 }
      );
    }

    // Keep only the last 10 valid previous messages.
    const safeHistory: ChatMessage[] = Array.isArray(history)
      ? history
          .filter(
            (item: Partial<ChatMessage>) =>
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string"
          )
          .slice(-10)
      : [];

    const contents = [
      ...safeHistory.map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: studioKnowledge }],
          },
          contents,
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 400,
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
        {
          error: data.error?.message || "Gemini API request failed",
        },
        { status: response.status }
      );
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text || "")
        .join("") || "Sorry, I couldn't generate a response.";

    const elapsedMs = Date.now() - startTime;

    console.log(`Gemini response time: ${elapsedMs}ms`);

    return NextResponse.json({
      reply,
      elapsedMs,
    });

  } catch (error) {
    console.error("Chat API Error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
