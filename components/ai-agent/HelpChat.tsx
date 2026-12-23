"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* SETTINGS: edit these                                                */
/* ------------------------------------------------------------------ */
// "go" targets → the id of each section on your page
const DEST = {
  hero: { id: "hero", label: "Home" },
  work: { id: "work", label: "Our work" },
  services: { id: "services", label: "Services" },
  team: { id: "team", label: "The team" },
  contact: { id: "contact", label: "Contact" },
} as const;
type DestKey = keyof typeof DEST;

// Which side of the screen the help button and chat sit on.
// Use "left" if another chat button is already in the bottom-right corner.
// const SIDE: "left" | "right" = "left";
// const SIDE_CLASS = SIDE === "left" ? "left-4 md:left-6" : "right-4 md:right-6";
const SIDE_CLASS = "right-4 md:right-6";

const GREETING =
  "Hi! I’m the NEXTIVITY assistant. Tell me what you’re looking for and I’ll take you straight there.";

const STARTERS = [
  "What do you offer?",
  "Show me your work",
  "Who is on the team?",
  "I want a quote",
];

/* Instant answers (used for the buttons, and as a backup if the AI is offline) */
type Intent = { keys: string[]; reply: string; go: DestKey };
const INTENTS: Intent[] = [
  {
    keys: ["contact", "hire", "quote", "price", "pricing", "cost", "budget", "email", "phone", "whatsapp", "call", "talk", "start", "order", "book"],
    reply: "Pricing depends on what you need, so the best way is to tell us about your project. I’ll take you to the contact section.",
    go: "contact",
  },
  {
    keys: ["service", "offer", "what do you do", "website", "web", "app", "design", "logo", "video", "motion", "ui", "ux", "graphic", "edit", "brand"],
    reply: "We build websites and apps, and do UI/UX, graphic design, motion graphics and video editing. Here’s the full list.",
    go: "services",
  },
  {
    keys: ["work", "portfolio", "project", "example", "sample", "previous", "case", "done"],
    reply: "Here are some of our recent projects. Click any one to see it in detail.",
    go: "work",
  },
  {
    keys: ["team", "who", "people", "student", "member", "cv", "resume", "about", "founder"],
    reply: "Meet the team. Click a name to see their website or CV.",
    go: "team",
  },
  {
    keys: ["home", "top", "beginning", "main"],
    reply: "Taking you back to the top.",
    go: "hero",
  },
];

function matchIntent(text: string): Intent | null {
  const t = text.toLowerCase();
  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const score = intent.keys.filter((k) => new RegExp(`\\b${k}`).test(t)).length;
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return best;
}

const FALLBACK: { text: string; go: DestKey } = {
  text: "I’m not sure about that one. The quickest way is to message our team directly.",
  go: "contact",
};

/* ------------------------------------------------------------------ */
type Msg = { id: number; from: "bot" | "user"; text: string; go?: DestKey };

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function followUps(current?: DestKey): string[] {
  const all: Record<string, DestKey> = {
    "What do you offer?": "services",
    "Show me your work": "work",
    "Who is on the team?": "team",
    "I want a quote": "contact",
  };
  return STARTERS.filter((s) => all[s] !== current);
}

export default function HelpChat() {
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [chips, setChips] = useState<string[]>(STARTERS);
  const [messages, setMessages] = useState<Msg[]>([
    { id: 0, from: "bot", text: GREETING },
  ]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  /* open / close animation */
  useGSAP(
    () => {
      const d = reducedMotion() ? 0 : 0.45;
      gsap.to(panelRef.current, {
        autoAlpha: open ? 1 : 0,
        y: open ? 0 : 24,
        scale: open ? 1 : 0.96,
        duration: d,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    { dependencies: [open] }
  );

  /* each new message slides in */
  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".msg", listRef.current);
      const last = items[items.length - 1];
      if (last && !reducedMotion()) {
        gsap.from(last, { y: 14, opacity: 0, duration: 0.45, ease: "power3.out" });
      }
    },
    { dependencies: [messages.length], scope: listRef }
  );

  /* keep the newest message in view */
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  /* focus the input when opened, close with Esc */
  useEffect(() => {
    if (!open) return;
    const f = setTimeout(() => inputRef.current?.focus(), 450);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(f);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function goTo(key: DestKey) {
    const el = document.getElementById(DEST[key].id);
    el?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    // On phones the chat covers the page, so tuck it away after scrolling
    if (window.innerWidth < 768) later(() => setOpen(false), 1100);
  }

  function addBot(text: string, go?: DestKey) {
    setMessages((m) => [...m, { id: nextId.current++, from: "bot", text, go }]);
    setChips(followUps(go));
    if (go) later(() => goTo(go), 900);
  }

  async function ask(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;

    const history = [...messages, { id: -1, from: "user" as const, text }]
      .slice(-8)
      .map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text }));

    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setChips([]);
    setBusy(true);

    // 1) try the AI route
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok) throw new Error("api");
      const data: { reply?: string; go?: DestKey | null } = await res.json();
      if (!data.reply) throw new Error("empty");
      setBusy(false);
      addBot(data.reply, data.go && data.go in DEST ? data.go : undefined);
      return;
    } catch {
      /* 2) fall back to the built-in answers */
    }

    const hit = matchIntent(text);
    later(() => {
      setBusy(false);
      if (hit) addBot(hit.reply, hit.go);
      else addBot(FALLBACK.text, FALLBACK.go);
    }, 600);
  }

  return (
    <>
      {/* CHAT PANEL */}
      <div
        ref={panelRef}
        role="dialog"
        aria-label="Help chat"
        className={`invisible fixed bottom-24 ${SIDE_CLASS} z-[90] flex h-[min(72vh,580px)] w-[min(92vw,390px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161616] text-white opacity-0 shadow-2xl`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="flex items-center gap-2 text-base font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#E62929]" />
              NEXTIVITY assistant
            </p>
            <p className="text-xs text-[#999999]">Ask a question and I’ll take you there</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E62929]"
          >
            <X size={18} />
          </button>
        </div>

        {/* messages */}
        <div
          ref={listRef}
          aria-live="polite"
          className="flex-1 space-y-3 overflow-y-auto px-4 py-5"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`msg flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}
            >
              <p
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                  m.from === "user"
                    ? "rounded-br-sm bg-[#E62929] text-white"
                    : "rounded-bl-sm bg-white/10"
                }`}
              >
                {m.text}
              </p>
              {m.go && (
                <button
                  onClick={() => goTo(m.go!)}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#E62929] px-3.5 py-1.5 text-xs font-semibold text-[#E62929] transition-colors hover:bg-[#E62929] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E62929]"
                >
                  Take me to {DEST[m.go].label} <ArrowUpRight size={14} />
                </button>
              )}
            </div>
          ))}

          {busy && (
            <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-4" aria-label="Typing">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/70"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          )}
        </div>

        {/* quick questions */}
        {chips.length > 0 && !busy && (
          <div className="flex flex-wrap gap-2 px-4 pb-3">
            {chips.map((c) => (
              <button
                key={c}
                onClick={() => {
                  const hit = matchIntent(c);
                  setMessages((m) => [...m, { id: nextId.current++, from: "user", text: c }]);
                  setChips([]);
                  setBusy(true);
                  later(() => {
                    setBusy(false);
                    if (hit) addBot(hit.reply, hit.go);
                  }, 600);
                }}
                className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs transition-colors hover:border-[#E62929] hover:bg-[#E62929] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E62929]"
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={300}
            placeholder="Type your question…"
            aria-label="Type your question"
            className="h-11 flex-1 rounded-full bg-white/10 px-5 text-sm text-white placeholder:text-[#888888] focus:outline focus:outline-2 focus:outline-[#E62929]"
          />
          <button
            type="submit"
            disabled={!input.trim() || busy}
            aria-label="Send"
            className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#E62929] transition-opacity disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Send size={18} />
          </button>
        </form>
      </div>

      {/* FLOATING BUTTON */}
      <button
        onClick={() => {
          setOpen((o) => !o);
          setSeen(true);
        }}
        aria-label={open ? "Close help chat" : "Open help chat"}
        aria-expanded={open}
        className={`fixed bottom-5 ${SIDE_CLASS} z-[90] flex h-14 items-center gap-3 rounded-full bg-[#E62929] px-5 text-sm font-semibold text-white shadow-xl transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
      >
        {!seen && !open && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#E62929]/60" />
        )}
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        <span className="hidden md:inline">{open ? "Close" : "Need help?"}</span>
      </button>
    </>
  );
}