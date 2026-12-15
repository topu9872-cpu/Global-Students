"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  MoreHorizontal,
  Paperclip,
  Image as ImageIcon,
  Smile,
  Send,
  CheckCheck,
  HelpCircle,
} from "lucide-react";
import { ChatMessage } from "./Types/chat";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

interface ChatThreadProps {
  recipientName: string;
  recipientRole: string;
  isOnline?: boolean;
  recipientAvatar: string;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
}

export function ChatThread({
  recipientName,
  recipientRole,
  isOnline = true,
  recipientAvatar,
  messages,
  onSendMessage,
}: ChatThreadProps) {
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);
  console.log(messages);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft("");
  };

  let newDividerRendered = false;

  const router = useRouter();
  const user={
    id:3,
    name:'topu'
  }
  return (
    <div className="flex flex-col h-screen bg-[#F7FAFC] text-slate-900">
      {/* Top Chat Header */}
      <header className="h-16 shrink-0 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Back to messages"
            className="shrink-0 p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Recipient Info */}
          <Link
            href={`/community/u/${encodeURIComponent(user.name)}/${user.id}`}
            className="flex items-center gap-3 min-w-0 group"
          >
            <Image
              width={60}
              height={60}
              src={recipientAvatar}
              alt={recipientName}
              className="w-9 h-9 rounded-full object-cover shrink-0 bg-slate-200"
            />

            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate group-hover:text-teal-700 transition-colors">
                {recipientName}
              </p>

              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="truncate">{recipientRole}</span>

                {isOnline && (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1 text-[#25855A] font-medium shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#25855A]" />
                      Online
                    </span>
                  </>
                )}
              </div>
            </div>
          </Link>
        </div>

        <button
          type="button"
          aria-label="Conversation options"
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </header>

      {/* Scrollable Message Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-10 py-6 space-y-5">
        {/* Date Pill */}
        <div className="flex justify-center">
          <span className="px-3 py-0.5 rounded-full bg-[#E8EEF3] text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            TODAY
          </span>
        </div>

        {messages.map((msg, index) => {
          const showNewDivider = msg.isNew && !newDividerRendered;
          if (showNewDivider) newDividerRendered = true;

          const prevMsg = index > 0 ? messages[index - 1] : null;
          const showSenderMeta =
            msg.sender === "them" &&
            (!prevMsg ||
              prevMsg.sender !== "them" ||
              prevMsg.timestamp !== msg.timestamp ||
              showNewDivider);

          const showOutgoingMeta =
            msg.sender === "me" &&
            (!prevMsg ||
              prevMsg.sender !== "me" ||
              prevMsg.timestamp !== msg.timestamp);

          return (
            <React.Fragment key={msg.id}>
              {showNewDivider && (
                <div className="flex items-center gap-4 my-4">
                  <div className="flex-1 h-px bg-slate-200/90" />
                  <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    NEW MESSAGES
                  </span>
                  <div className="flex-1 h-px bg-slate-200/90" />
                </div>
              )}

              {msg.sender === "them" ? (
                <div className="max-w-2xl">
                  {showSenderMeta && (
                    <div className="flex items-center gap-2 mb-1.5">
                      <img
                        src={msg.avatar || recipientAvatar}
                        alt={msg.senderName}
                        className="w-6 h-6 rounded-full object-cover bg-slate-200"
                      />
                      <span className="text-xs font-semibold text-slate-800">
                        {msg.senderName}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {msg.timestamp}
                      </span>
                    </div>
                  )}

                  <div className="pl-8 space-y-2">
                    {msg.text && (
                      <div className="inline-block rounded-xl bg-[#EDF1F5] px-4 py-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {msg.text}
                      </div>
                    )}

                    {msg.attachment && (
                      <div className="w-fit max-w-sm rounded-xl bg-[#EDF1F5] border border-slate-200/70 p-3 flex items-center gap-3">
                        <div className="w-10 h-12 rounded-md bg-white border border-slate-200 flex flex-col items-center justify-center shrink-0">
                          <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide rounded bg-[#D9534F] text-white">
                            PDF
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {msg.attachment.fileName}
                          </p>
                          <p className="text-[11px] text-slate-600">
                            {msg.attachment.category}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {msg.attachment.size} · {msg.attachment.pages}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-end">
                  {showOutgoingMeta && (
                    <div className="flex items-center gap-1.5 mb-1.5 text-[11px]">
                      <span className="font-semibold text-slate-700">
                        {msg.senderName}
                      </span>
                      <span className="text-slate-400">{msg.timestamp}</span>
                    </div>
                  )}

                  <div className="max-w-xl flex flex-col items-end space-y-2">
                    {msg.text && (
                      <div className="inline-flex items-end gap-2 rounded-xl bg-[#DDF0F4] px-4 py-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        <span>{msg.text}</span>
                        {msg.isRead && (
                          <CheckCheck className="w-3.5 h-3.5 text-[#3B8EA5] shrink-0 mb-0.5" />
                        )}
                      </div>
                    )}

                    {msg.sharedQuestion && (
                      <div className="w-full max-w-md rounded-xl bg-[#DDF0F4] border border-[#C6E4EA] p-3.5 flex items-start gap-3 text-left">
                        <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                          <HelpCircle className="w-4 h-4 text-[#23535A]" />
                          <span className="text-[10px] font-semibold text-[#23535A]">
                            Question
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug mb-1">
                            {msg.sharedQuestion.title}
                          </p>
                          <p className="text-[11px] font-medium text-slate-700">
                            {msg.sharedQuestion.subtitle}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            From &lsquo;{msg.sharedQuestion.sourceGroup}&rsquo;
                            · {msg.sharedQuestion.repliesCount} replies
                          </p>
                        </div>

                        {msg.isRead && (
                          <CheckCheck className="w-3.5 h-3.5 text-[#3B8EA5] shrink-0 self-end" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}

        <div ref={bottomRef} />
      </div>

      {/* Bottom Composer Bar */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 bg-white border-t border-slate-200/80 px-4 sm:px-6 py-3"
      >
        <div className="flex items-center justify-between gap-3 mb-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message..."
            className="w-full text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3 text-slate-500">
            <button
              type="button"
              aria-label="Attach file"
              className="hover:text-slate-800 transition-colors"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Insert image"
              className="hover:text-slate-800 transition-colors"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 text-slate-500">
            <button
              type="button"
              aria-label="Insert emoji"
              className="hover:text-slate-800 transition-colors"
            >
              <Smile className="w-4 h-4" />
            </button>
            <button
              type="submit"
              aria-label="Send message"
              className="text-[#17464C] hover:text-[#0E2D31] transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
