
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
    ArrowUp,
    X,
    Sparkles,
    Minus,
    Mic,
    MicOff,
    Volume2,
    VolumeX,
} from "lucide-react";

type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
};
type SpeechRecognitionResultEvent = {
    resultIndex: number;
    results: {
        length: number;
        [index: number]: {
            isFinal: boolean;
            [index: number]: {
                transcript: string;
            };
        };
    };
};

type SpeechRecognitionErrorEvent = {
    error: string;
};

type SpeechRecognitionLike = {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
    onend: (() => void) | null;
    start: () => void;
    stop: () => void;
};

type SpeechWindow = Window & {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

const INITIAL_MESSAGE: Message = {
    id: "1",
    role: "assistant",
    content:
        "Hey! I'm your creative NEXTIVITY assistant. I can help you explore ideas, understand our services, or start a new digital project. What are you thinking about?",
};

const SUGGESTIONS = [
    "Explore your services",
    "I have a project idea",
    "Let's build something",
];

export default function AIAgent() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        INITIAL_MESSAGE,
    ]);

    const orbRef = useRef<HTMLDivElement>(null);
    const coreRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const pulseRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [speechLanguage, setSpeechLanguage] = useState("en-US");
    const transcriptRef = useRef("");
    const speechTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

    // Orb animations
    useEffect(() => {
        const core = coreRef.current;
        const ring = ringRef.current;
        const pulse = pulseRef.current;

        if (!core || !ring || !pulse) return;

        const coreAnimation = gsap.to(core, {
            scale: 1.12,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        const ringAnimation = gsap.to(ring, {
            rotation: 360,
            duration: 12,
            repeat: -1,
            ease: "none",
        });

        const pulseAnimation = gsap.to(pulse, {
            scale: 1.5,
            opacity: 0,
            duration: 2,
            repeat: -1,
            ease: "power1.out",
        });

        return () => {
            coreAnimation.kill();
            ringAnimation.kill();
            pulseAnimation.kill();
        };
    }, []);

    // Chat panel animation
    useEffect(() => {
        const panel = panelRef.current;

        if (!panel) return;

        if (isOpen) {
            gsap.fromTo(
                panel,
                {
                    opacity: 0,
                    y: 30,
                    scale: 0.95,
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.35,
                    ease: "power3.out",
                }
            );

            setTimeout(() => inputRef.current?.focus(), 350);
        }
    }, [isOpen]);

    // Auto-scroll when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, isTyping]);


    useEffect(() => {
        return () => {
            recognitionRef.current?.stop();

            if (speechTimerRef.current) {
                clearTimeout(speechTimerRef.current);
            }

            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);
    // Open / close chat
    const toggleChat = () => {
        if (isOpen && panelRef.current) {
            gsap.to(panelRef.current, {
                opacity: 0,
                y: 20,
                scale: 0.95,
                duration: 0.2,
                ease: "power2.in",
                onComplete: () => setIsOpen(false),
            });
        } else {
            setIsOpen(true);
        }
    };

    // Speak the AI response
    const speakResponse = (text: string) => {
        if (!isVoiceEnabled || !("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        utterance.lang = speechLanguage;
        utterance.rate = 1;
        utterance.pitch = 1;

        window.speechSynthesis.speak(utterance);
    };

    // Stop current audio
    const stopSpeaking = () => {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    };

    // Start microphone
    const startListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            return;
        }

        const speechWindow = window as SpeechWindow;

        const SpeechRecognition =
            speechWindow.SpeechRecognition ||
            speechWindow.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech recognition is not supported. Please use Google Chrome.");
            return;
        }

        // Clear previous transcript
        transcriptRef.current = "";
        setInput("");

        if (speechTimerRef.current) {
            clearTimeout(speechTimerRef.current);
        }

        const recognition = new SpeechRecognition();

        recognition.lang = speechLanguage;
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = (event) => {
            let interimTranscript = "";

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const result = event.results[i];
                const transcript = result[0].transcript;

                if (result.isFinal) {
                    transcriptRef.current += transcript + " ";
                } else {
                    interimTranscript += transcript;
                }
            }

            // Show recognized words in the input field
            const currentText =
                transcriptRef.current + interimTranscript;

            setInput(currentText);

            // Automatically send after 1.5 seconds of silence
            if (transcriptRef.current.trim()) {
                if (speechTimerRef.current) {
                    clearTimeout(speechTimerRef.current);
                }

                speechTimerRef.current = setTimeout(() => {
                    const finalText = transcriptRef.current.trim();

                    if (finalText) {
                        recognition.stop();
                        setIsListening(false);
                        sendMessage(finalText);
                    }
                }, 1500);
            }
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognitionRef.current = recognition;

        try {
            recognition.start();
            setIsListening(true);
        } catch (error) {
            console.error("Microphone error:", error);
            setIsListening(false);
        }
    };
    // Send message to AI
    const sendMessage = async (text?: string) => {
        const content = (text ?? input).trim();

        if (!content || isTyping) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: "user",
            content,
        };

        // Keep previous messages for conversation context.
        // Exclude the initial welcome message.
        const history = messages
            .filter((msg) => msg.id !== INITIAL_MESSAGE.id)
            .slice(-10)
            .map((msg) => ({
                role: msg.role,
                content: msg.content,
            }));

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: content,
                    history,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                console.error("API Error:", {
                    status: response.status,
                    data,
                });

                throw new Error(
                    data.error || `API failed: ${response.status}`
                );
            }

            const assistantMessage: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content:
                    data.reply || "Sorry, I couldn't generate a response.",
            };

            setMessages((prev) => [
                ...prev,
                assistantMessage,
            ]);

            // Speak the AI response if voice is enabled
            speakResponse(assistantMessage.content);
        } catch (error) {
            console.error("Chat error:", error);

            const errorMessage: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content:
                    error instanceof Error
                        ? error.message
                        : "Sorry, something went wrong. Please try again.",
            };

            setMessages((prev) => [
                ...prev,
                errorMessage,
            ]);
        } finally {
            setIsTyping(false);
        }
    };

    // Handle Enter key
    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Floating AI Orb */}
            <div
                ref={orbRef}
                className="fixed bottom-6 right-6 z-50"
            >
                {!isOpen && (
                    <button
                        onClick={toggleChat}
                        aria-label="Open AI assistant"
                        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-xl shadow-red-600/30 transition-transform hover:scale-110"
                    >
                        <div
                            ref={pulseRef}
                            className="absolute inset-0 rounded-full bg-red-500"
                        />

                        <div
                            ref={ringRef}
                            className="absolute inset-1 rounded-full border-2 border-white/40 border-t-white"
                        />

                        <div
                            ref={coreRef}
                            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-red-800 shadow-inner"
                        >
                            <Sparkles
                                size={21}
                                className="text-white"
                            />
                        </div>
                    </button>
                )}
            </div>

            {/* Chat Window */}
            {isOpen && (
                <div
                    ref={panelRef}
                    className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[380px] max-h-[calc(100vh-48px)] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between bg-gradient-to-r from-red-600 to-red-500 px-5 py-4 text-white">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                                <Sparkles size={20} />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold">
                                    Creative NEXTIVITY AI
                                </h3>

                                <p className="text-xs text-white/80">
                                    Your creative assistant
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={toggleChat}
                                aria-label="Minimize chat"
                                className="rounded-full p-2 transition hover:bg-white/20"
                            >
                                <Minus size={18} />
                            </button>

                            <button
                                onClick={toggleChat}
                                aria-label="Close chat"
                                className="rounded-full p-2 transition hover:bg-white/20"
                            >
                                <X size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "user"
                                        ? "rounded-br-sm bg-red-600 text-white"
                                        : "rounded-bl-sm border border-gray-200 bg-white text-gray-800 shadow-sm"
                                        }`}
                                >
                                    {message.content}
                                </div>
                            </div>
                        ))}

                        {/* Typing indicator */}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-gray-200 bg-white px-4 py-3 shadow-sm">
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" />
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggestions */}
                    {messages.length === 1 && (
                        <div className="border-t border-gray-100 bg-white px-4 py-3">
                            <p className="mb-2 text-xs font-medium text-gray-500">
                                You can ask me about:
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {SUGGESTIONS.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        onClick={() => sendMessage(suggestion)}
                                        disabled={isTyping}
                                        className="rounded-full border border-red-200 px-3 py-2 text-xs text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}


                    {/* Input and Voice Controls */}
                    <div className="border-t border-gray-200 bg-white p-4">

                        {/* Voice settings */}
                        <div className="mb-3 flex items-center justify-between">

                            {/* Language selection */}
                            <select
                                value={speechLanguage}
                                onChange={(e) => setSpeechLanguage(e.target.value)}
                                className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-600 outline-none"
                            >
                                <option value="en-US">English</option>
                                <option value="ne-NP">नेपाली</option>
                            </select>

                            {/* Voice response toggle */}
                            <button
                                onClick={() => {
                                    const nextState = !isVoiceEnabled;
                                    setIsVoiceEnabled(nextState);

                                    if (!nextState) {
                                        stopSpeaking();
                                    }
                                }}
                                aria-label={
                                    isVoiceEnabled
                                        ? "Disable voice responses"
                                        : "Enable voice responses"
                                }
                                title={
                                    isVoiceEnabled
                                        ? "Turn voice responses off"
                                        : "Turn voice responses on"
                                }
                                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition ${isVoiceEnabled
                                    ? "bg-red-50 text-red-600"
                                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                    }`}
                            >
                                {isVoiceEnabled ? (
                                    <Volume2 size={15} />
                                ) : (
                                    <VolumeX size={15} />
                                )}

                                {isVoiceEnabled ? "Voice On" : "Voice Off"}
                            </button>
                        </div>

                        {/* Message input */}
                        <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-2 focus-within:border-red-400 focus-within:ring-2 focus-within:ring-red-100">

                            {/* Microphone */}
                            <button
                                onClick={startListening}
                                disabled={isTyping}
                                aria-label={
                                    isListening ? "Stop listening" : "Start voice input"
                                }
                                title={
                                    isListening ? "Stop listening" : "Speak your message"
                                }
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${isListening
                                    ? "animate-pulse bg-red-600 text-white"
                                    : "text-gray-500 hover:bg-gray-200"
                                    }`}
                            >
                                {isListening ? (
                                    <MicOff size={18} />
                                ) : (
                                    <Mic size={18} />
                                )}
                            </button>

                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={
                                    isListening
                                        ? "Listening..."
                                        : "Ask me anything..."
                                }
                                disabled={isTyping}
                                className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 disabled:opacity-50"
                            />

                            {/* Send */}
                            <button
                                onClick={() => sendMessage()}
                                disabled={!input.trim() || isTyping}
                                aria-label="Send message"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                            >
                                <ArrowUp size={18} />
                            </button>
                        </div>

                        <p className="mt-2 text-center text-[10px] text-gray-400">
                            Type or speak in your preferred language
                        </p>
                    </div>

                </div>
            )}
        </>
    );
}
