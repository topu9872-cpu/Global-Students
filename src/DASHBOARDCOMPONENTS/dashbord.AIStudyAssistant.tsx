'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  Mic,
  MessageSquare,
  Send,
  FileText,
  Lightbulb,
  BookOpen,
  HelpCircle,
  Bot,
} from 'lucide-react';
import type {
  AIStudyAssistantProps,
  ChatMessage,
} from './Dashboard_Types.ts/MainDashbord';

export default function AIStudyAssistant({
  messages,
  onSendMessage,
}: AIStudyAssistantProps) {
  const [input, setInput] = useState('');
  const [isVoiceMode, setIsVoiceMode] = useState(false);

  const quickActions = [
    { label: 'Summarize', icon: FileText, prompt: 'Summarize my latest lecture notes on Macroeconomics.' },
    { label: 'Explain', icon: Lightbulb, prompt: 'Explain photosynthesis in simple terms.' },
    { label: 'Study Tips', icon: BookOpen, prompt: 'Give me 3 active recall study tips for finals.' },
    { label: 'Quiz Me', icon: HelpCircle, prompt: 'Quiz me with 3 multiple-choice questions on World History.' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input.trim());
    setInput('');
  };

  return (
    <div className="flex h-full min-h-110 w-full min-w-0 flex-col justify-between rounded-3xl border border-(--border-color) bg-(--accent-soft)  shadow-xs sm:min-h-120 md:p-4 xl:w-auto">
      {isVoiceMode ? (
        <section className="flex min-h-110 min-w-0 flex-1 flex-col rounded-2xl border border-(--border-color) bg-(--card-bg)  backdrop-blur-xs p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 fill-(--accent-color) text-(--accent-color)" />
                <h2 className="text-lg font-bold text-(--text-primary) sm:text-xl">
                  AI Real Talk
                </h2>
              </div>
              <p className="mt-1 text-sm text-(--text-secondary)">
                Voice conversation mode
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsVoiceMode(false)}
              aria-label="Return to chat"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-(--text-secondary) transition-colors hover:bg-(--accent-soft) hover:text-(--accent-color)"
            >
              <MessageSquare className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="relative mb-7 flex h-36 w-36 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-(--accent-soft) animate-pulse" />
              <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-(--accent-color) text-white shadow-lg">
                <Bot className="h-12 w-12" />
              </span>
            </div>
            <h3 className="text-xl font-bold text-(--text-primary)">
              Talk with your AI study assistant
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-(--text-secondary)">
              Ask questions and explore your studies through a voice-focused
              conversation.
            </p>
            <div
              aria-hidden="true"
              className="mt-7 flex h-8 items-center gap-1.5"
            >
              <span className="h-3 w-1 rounded-full bg-(--accent-soft)" />
              <span className="h-6 w-1 rounded-full bg-(--accent-soft)" />
              <span className="h-4 w-1 rounded-full bg-(--accent-color)" />
              <span className="h-8 w-1 rounded-full bg-(--accent-color)" />
              <span className="h-5 w-1 rounded-full bg-(--accent-color)" />
              <span className="h-7 w-1 rounded-full bg-(--accent-soft)" />
              <span className="h-3 w-1 rounded-full bg-(--accent-soft)" />
            </div>
            <p className="mt-5 text-xs text-(--text-secondary)">
              Voice recording is not active in this UI preview.
            </p>
          </div>
        </section>
      ) : (
        <>
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-(--accent-color) fill-(--accent-color)" />
          <h2 className="text-lg sm:text-xl font-bold text-(--text-primary)">
            AI Study Assistant
          </h2>
        </div>
        <p className="text-sm text-(--text-secondary) mt-0.5">
          Ask anything, get instant help!
        </p>
      </div>


      {/* Message Feed Box */}
      <div className="flex w-full  min-h-0 flex-1 flex-col space-y-3 rounded-2xl border-2 border-(--border-color) bg-(--card-bg) p-4 backdrop-blur-xs">
        <div className="min-h-[max(18rem,calc(100dvh-20rem))] min-w-0 flex-1 space-y-3 overflow-y-auto pr-1 2xl:min-h-72">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-(--accent-color) text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] min-w-0 wrap-break-word rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-(--accent-color) text-white'
                    : 'bg-(--accent-soft) text-(--text-primary) border border-(--border-color)'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex min-h-16 min-w-0 items-center gap-1.5 rounded-2xl border border-(--border-color) bg-(--card-bg) p-1.5 pl-2.5 shadow-xs sm:gap-2 sm:pl-3.5"
      >
        <label
          title="Attach files or images"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-(--text-secondary) transition-colors hover:bg-(--accent-soft) hover:text-(--accent-color) focus-within:ring-2 focus-within:ring-(--accent-color)"
        >
          <Plus className="h-5 w-5" />
          <input
            type="file"
            multiple
            aria-label="Attach files or images"
            className="sr-only"
          />
        </label>

        <button
          type="button"
          onClick={() => setIsVoiceMode(true)}
          aria-label="Open AI Real Talk voice mode"
          title="Open AI Real Talk"
          className="text-(--text-secondary) hover:text-(--accent-color) p-1.5 rounded-lg transition-colors"
        >
          <Mic className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question... (e.g. Explain photosynthesis)"
          className="min-w-0 flex-1 bg-transparent py-3 text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none"
        />

        <button
          type="submit"
          className="w-12 h-12 rounded-xl bg-(--accent-color) hover:opacity-90 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
        {/* Quick Action Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-(--border-color)">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                onClick={() => onSendMessage(action.prompt)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-(--card-bg) hover:bg-(--accent-soft) text-(--text-primary) border border-(--border-color) text-xs font-medium shadow-2xs transition-all cursor-pointer"
              >
                <Icon className="w-3.5 h-3.5 text-(--accent-color)" />
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>
        </>
      )}
    </div>
  );
}