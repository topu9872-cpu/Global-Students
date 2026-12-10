"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Plus,
  Mic,
  MicOff,
  MessageSquare,
  Send,
  FileText,
  Lightbulb,
  BookOpen,
  HelpCircle,
  Bot,
  Volume2,
  VolumeX,
  Square,
  Info,
  LucideIcon,
} from "lucide-react";

import type {
  AIStudyAssistantProps,
  QuickAction,
  UserRole,
} from "./Dashboard_Types.ts/MainDashbord";

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult:
    | ((e: {
        results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
      }) => void)
    | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

const ROLE_ACTIONS: Record<UserRole, QuickAction[]> = {
  teacher: [
    {
      label: "Lesson Plan",
      icon: BookOpen,
      prompt: "Help me create a structured lesson plan.",
    },
    {
      label: "Generate Quiz",
      icon: HelpCircle,
      prompt: "Generate 5 multiple-choice questions for my students.",
    },
    {
      label: "Assignment",
      icon: FileText,
      prompt: "Help me create an educational assignment.",
    },
    {
      label: "Teaching Tips",
      icon: Lightbulb,
      prompt: "Give me practical teaching strategies.",
    },
  ],
  student: [
    {
      label: "Summarize",
      icon: FileText,
      prompt: "Summarize my latest lecture notes.",
    },
    {
      label: "Explain",
      icon: Lightbulb,
      prompt: "Explain this topic in simple terms.",
    },
    {
      label: "Study Tips",
      icon: BookOpen,
      prompt: "Give me 3 active recall study tips.",
    },
    {
      label: "Quiz Me",
      icon: HelpCircle,
      prompt: "Quiz me with 3 multiple-choice questions.",
    },
  ],
  institution: [],
} as const;

const AIStudyAssistant = ({
  messages,
  onSendMessage,
  onAttachFiles,
}: AIStudyAssistantProps & { onAttachFiles?: (files: FileList) => void }) => {
  const [input, setInput] = useState("");
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [voiceError, setVoiceError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const lastSpokenId = useRef<string | null>(null);

  // Replace with authenticated user data
  const user = { role: "teacher" };
  const quickActions = user?.role ? ROLE_ACTIONS[user.role as UserRole] : [];
  const latestAssistant = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!isVoiceMode || isMuted || !latestAssistant) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (lastSpokenId.current === latestAssistant.id) return;

    lastSpokenId.current = latestAssistant.id;
    stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(latestAssistant.content);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  }, [latestAssistant, isVoiceMode, isMuted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput("");
  };

  const startListening = () => {
    if (isListening) return;

    const win = window as Window & {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRecognition =
      win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Speech recognition is not supported in this browser. Try Chrome.",
      );
      return;
    }

    stopSpeaking();
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .filter((r) => r.isFinal)
        .map((r) => r[0].transcript)
        .join(" ")
        .trim();
      if (transcript) onSendMessage(transcript);
    };

    recognition.onerror = (event) => {
      setVoiceError(
        event.error === "not-allowed"
          ? "Microphone permission denied. Please allow microphone access."
          : `Voice recognition error: ${event.error}`,
      );
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;

    try {
      recognition.start();
      setIsListening(true);
      setVoiceError("");
    } catch {
      setIsListening(false);
      setVoiceError("Unable to start microphone. Please try again.");
    }
  };

  const toggleVoiceMode = (open: boolean) => {
    if (open) {
      lastSpokenId.current = latestAssistant?.id ?? null;
      setVoiceError("");
      setIsVoiceMode(true);
    } else {
      stopListening();
      stopSpeaking();
      setIsVoiceMode(false);
      setVoiceError("");
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      if (!prev) stopSpeaking();
      return !prev;
    });
  };

  return (
    <div className=" flex h-200 max-h-screen min-h-0 w-full min-w-0 flex-col rounded-3xl border-8 border-(--border-color) bg-(--accent-soft) p-3 shadow-xs sm:p-4">
      {isVoiceMode ? (
        <section className="flex min-h-0 flex-1 flex-col rounded-2xl border border-(--border-color) bg-(--card-bg) p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 fill-(--accent-color) text-(--accent-color)" />
                <h2 className="text-lg font-bold text-(--text-primary)">
                  AI Real Talk
                </h2>
              </div>
              <p className="mt-1 text-sm text-(--text-secondary)">
                Voice conversation mode
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleVoiceMode(false)}
              aria-label="Return to chat"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-(--text-secondary) transition-colors hover:bg-(--accent-soft) hover:text-(--accent-color)"
            >
              <MessageSquare className="h-5 w-5" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col items-center justify-center text-center">
            <div className="relative mb-6 flex h-36 w-36 items-center justify-center">
              <span
                className={`absolute inset-0 rounded-full bg-(--accent-soft) ${
                  isListening ? "animate-ping" : "animate-pulse"
                }`}
              />
              <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-(--accent-color) text-white shadow-lg">
                <Bot className="h-12 w-12" />
              </span>
            </div>

            <h3 className="text-xl font-bold text-(--text-primary)">
              {isListening
                ? "Listening to you..."
                : "Talk with your AI assistant"}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-(--text-secondary)">
              {isListening
                ? "Speak naturally. Your message will be sent automatically."
                : "Ask anything and have a natural voice conversation with AI."}
            </p>

            {voiceError && (
              <p className="mt-3 max-w-sm text-xs text-red-500">{voiceError}</p>
            )}

            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={isListening ? stopListening : startListening}
                aria-label={isListening ? "Stop listening" : "Start listening"}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-(--accent-color) text-white shadow-md transition hover:opacity-90"
              >
                {isListening ? (
                  <MicOff className="h-6 w-6" />
                ) : (
                  <Mic className="h-6 w-6" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute AI" : "Mute AI"}
                title={isMuted ? "Unmute AI" : "Mute AI"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-(--border-color) text-(--text-secondary) hover:bg-(--accent-soft)"
              >
                {isMuted ? (
                  <VolumeX className="h-5 w-5" />
                ) : (
                  <Volume2 className="h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={stopSpeaking}
                aria-label="Stop AI speaking"
                title="Stop AI speaking"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-(--border-color) text-(--text-secondary) hover:bg-(--accent-soft)"
              >
                <Square className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-xs text-(--text-secondary)">
              {isListening
                ? "Microphone is active"
                : isMuted
                  ? "AI voice is muted"
                  : "Tap the microphone to start speaking"}
            </p>
          </div>
        </section>
      ) : (
        <>
          <div className="mb-3 ">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 fill-(--accent-color) text-(--accent-color)" />
              <h2 className="text-lg font-bold text-(--text-primary) sm:text-xl">
                AI {user.role === "student" ? "Study" : "Teaching"} Assistant
              </h2>
            </div>
            <p className="mt-0.5 text-sm text-(--text-secondary)">
              Ask anything, get instant help!
            </p>
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg)">
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 pr-2">
              {messages.length === 0 && (
                <div className="flex h-full min-h-32 flex-col items-center justify-center text-center">
                  <Bot className="mb-3 h-10 w-10 text-(--accent-color)" />
                  <p className="font-medium text-(--text-primary)">
                    How can I help you today?
                  </p>
                  <p className="mt-1 text-xs text-(--text-secondary)">
                    Start a conversation with your AI assistant.
                  </p>
                </div>
              )}

              {messages.map((msg) => {
                const isUser = msg.role === "student";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {!isUser && (
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(--accent-color) text-white">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] min-w-0 wrap-break-word rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        isUser
                          ? "bg-(--accent-color) text-white"
                          : "border border-(--border-color) bg-(--accent-soft) text-(--text-primary)"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex min-h-16 shrink-0 min-w-0 items-center gap-1.5 border-t border-(--border-color) bg-(--card-bg) p-2 sm:gap-2 sm:px-3"
            >
              <label
                title="Attach files or images"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-(--text-secondary) transition-colors hover:bg-(--accent-soft) hover:text-(--accent-color)"
              >
                <Plus className="h-5 w-5" />
                <input
                  type="file"
                  multiple
                  aria-label="Attach files or images"
                  className="sr-only"
                  onChange={(e) => {
                    if (e.target.files?.length) onAttachFiles?.(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>

              <button
                type="button"
                onClick={() => toggleVoiceMode(true)}
                aria-label="Open voice mode"
                title="AI Real Talk"
                className="rounded-lg p-1.5 text-(--text-secondary) transition-colors hover:bg-(--accent-soft) hover:text-(--accent-color)"
              >
                <Mic className="h-5 w-5" />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none"
              />

              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-(--accent-color) text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <p className="text-xs leading-relaxed text-(--text-secondary)">
              AI assistants can make mistakes.{" "}
              <span className="font-semibold text-amber-600 dark:text-amber-400">
                Please verify important information.
              </span>
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-(--border-color) pt-3">
            {quickActions.map(({ label, icon: Icon, prompt }) => (
              <button
                key={label}
                type="button"
                onClick={() => onSendMessage(prompt)}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-(--border-color) bg-(--card-bg) px-3 py-1.5 text-xs font-medium text-(--text-primary) shadow-2xs transition hover:bg-(--accent-soft)"
              >
                <Icon className="h-3.5 w-3.5 text-(--accent-color)" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AIStudyAssistant;
