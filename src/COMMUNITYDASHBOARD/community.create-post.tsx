"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";
import {
  X,
  ImagePlus,
  Globe,
  Users,
  Lock,
  ChevronDown,
  Smile,
  Type,
  Check,
  Palette,
} from "lucide-react";

type Audience = "Public" | "Followers" | "Only me";

type PostBackground = {
  id: string;
  label: string;
  className: string;
  swatchClass: string;
};

type CreatePostModalProps = {
  open: boolean;
  onClose: () => void;
  onPost?: (post: {
    content: string;
    audience: Audience;
    image: File | null;
    background: string | null;
  }) => void;
};

const backgrounds: PostBackground[] = [
  {
    id: "none",
    label: "Plain",
    className: "bg-transparent",
    swatchClass:
      "bg-(--bg-secondary) border border-dashed border-(--border-color)",
  },
  {
    id: "teal",
    label: "Deep Teal",
    className:
      "bg-gradient-to-br from-[#1B5860] to-[#0F2F34] shadow-inner ring-1 ring-inset ring-white/15",
    swatchClass: "bg-gradient-to-br from-[#1B5860] to-[#0F2F34]",
  },
  {
    id: "blue",
    label: "Cobalt",
    className:
      "bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] shadow-inner ring-1 ring-inset ring-white/15",
    swatchClass: "bg-gradient-to-br from-[#2563EB] to-[#1E3A8A]",
  },
  {
    id: "purple",
    label: "Amethyst",
    className:
      "bg-gradient-to-br from-[#7E22CE] to-[#4C1D95] shadow-inner ring-1 ring-inset ring-white/15",
    swatchClass: "bg-gradient-to-br from-[#7E22CE] to-[#4C1D95]",
  },
  {
    id: "rose",
    label: "Berry",
    className:
      "bg-gradient-to-br from-[#DB2777] to-[#831843] shadow-inner ring-1 ring-inset ring-white/15",
    swatchClass: "bg-gradient-to-br from-[#DB2777] to-[#831843]",
  },
  {
    id: "sunset",
    label: "Sunset",
    className:
      "bg-gradient-to-br from-[#EA580C] via-[#DB2777] to-[#9D174D] shadow-inner ring-1 ring-inset ring-white/20",
    swatchClass: "bg-gradient-to-br from-[#EA580C] via-[#DB2777] to-[#9D174D]",
  },
  {
    id: "ocean",
    label: "Ocean",
    className:
      "bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#17464C] shadow-inner ring-1 ring-inset ring-white/15",
    swatchClass: "bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#17464C]",
  },
  {
    id: "forest",
    label: "Emerald",
    className:
      "bg-gradient-to-br from-[#059669] to-[#064E3B] shadow-inner ring-1 ring-inset ring-white/15",
    swatchClass: "bg-gradient-to-br from-[#059669] to-[#064E3B]",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    className:
      "bg-gradient-to-br from-[#272B33] to-[#111318] shadow-inner ring-1 ring-inset ring-white/15",
    swatchClass: "bg-gradient-to-br from-[#272B33] to-[#111318]",
  },
];

const audienceOptions = [
  { value: "Public" as const, icon: Globe, description: "Anyone can see this" },
  {
    value: "Followers" as const,
    icon: Users,
    description: "Your followers only",
  },
  {
    value: "Only me" as const,
    icon: Lock,
    description: "Only you can see this",
  },
];

export default function CreatePostModal({
  open,
  onClose,
  onPost,
}: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [audience, setAudience] = useState<Audience>("Public");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [background, setBackground] = useState("none");
  const [showAudience, setShowAudience] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [emojiLoading, setEmojiLoading] = useState(false);
  const [showBackgrounds, setShowBackgrounds] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showEmoji) {
      setEmojiLoading(false);
      return;
    }

    setEmojiLoading(true);
    const timer = window.setTimeout(() => setEmojiLoading(false), 600);

    return () => window.clearTimeout(timer);
  }, [showEmoji]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  if (!open) return null;

  const selectedBackground =
    backgrounds.find((item) => item.id === background) ?? backgrounds[0];

  const hasBackground = background !== "none" && !preview;

  const handleImage = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;

    setPreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return URL.createObjectURL(file);
    });

    setImage(file);
    setBackground("none");
  };

  const removeImage = () => {
    setImage(null);
    setPreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return null;
    });

    if (fileRef.current) fileRef.current.value = "";
  };

  const handleEmoji = (emojiData: EmojiClickData) => {
    setContent((prev) => prev + emojiData.emoji);
  };

  const handlePost = () => {
    if (!content.trim() && !image) return;

    onPost?.({
      content: content.trim(),
      audience,
      image,
      background: hasBackground ? background : null,
    });

    setContent("");
    setAudience("Public");
    setBackground("none");
    setImage(null);
    setPreview(null);
    setShowEmoji(false);
    setShowAudience(false);

    onClose();
  };

  const SelectedIcon =
    audienceOptions.find((item) => item.value === audience)?.icon ?? Globe;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-post-title"
        className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-(--border-color) px-5 py-4">
          <div>
            <h2
              id="create-post-title"
              className="text-lg font-bold text-(--text-primary)"
            >
              Create a post
            </h2>
            <p className="mt-0.5 text-xs text-(--text-secondary)">
              Share something with your community.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-(--bg-secondary) text-(--text-secondary) transition hover:text-(--text-primary)"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-5 py-5">
          {/* User */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#17464C] text-sm font-bold text-white">
              MH
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-(--text-primary)">
                Your Name
              </p>

              <div className="relative mt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowAudience(!showAudience);
                    setShowEmoji(false);
                  }}
                  className="flex items-center gap-1.5 rounded-md border border-(--border-color) bg-(--bg-secondary) px-2.5 py-1 text-xs font-medium text-(--text-secondary)"
                >
                  <SelectedIcon size={12} />
                  {audience}
                  <ChevronDown size={12} />
                </button>

                {showAudience && (
                  <div className="absolute left-0 top-full z-30 mt-2 w-64 rounded-xl border border-(--border-color) bg-(--card-bg) p-1 shadow-xl">
                    {audienceOptions.map((option) => {
                      const Icon = option.icon;

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setAudience(option.value);
                            setShowAudience(false);
                          }}
                          className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-(--bg-secondary)"
                        >
                          <Icon size={18} className="text-(--text-secondary)" />
                          <span className="flex-1">
                            <span className="block text-sm font-semibold text-(--text-primary)">
                              {option.value}
                            </span>
                            <span className="block text-xs text-(--text-secondary)">
                              {option.description}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="relative mt-6">
            <button
              type="button"
              onClick={() => setShowBackgrounds((prev) => !prev)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                showBackgrounds
                  ? "bg-[#17464C]/10 text-[#17464C]"
                  : "text-(--text-secondary) hover:bg-[#17464C]/10 hover:text-[#17464C]"
              }`}
            >
              <Palette size={19} />
            </button>

            {showBackgrounds && (
              <div
                className={`absolute left-10 top-1/2 z-50 ml-2 -translate-y-1/2 overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) shadow-lg transition-[clip-path,opacity] duration-900 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                  showBackgrounds
                    ? "opacity-100 [clip-path:inset(0_0_0_0_round_12px)]"
                    : "pointer-events-none opacity-0 [clip-path:inset(0_100%_0_0_round_12px)]"
                }`}
              >
                <div className="flex w-max items-center gap-2 p-2">
                  {backgrounds.map((item, index) => {
                    const isSelected = background === item.id;
                    const isPlain = item.id === "none";

                    return (
                      <button
                        key={item.id}
                        type="button"
                        title={item.label}
                        onClick={() => setBackground(item.id)}
                        style={{
                          animation: showBackgrounds
                            ? `colorButtonIn 500ms ease-out ${index * 180}ms both`
                            : "none",
                        }}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          item.swatchClass
                        } ${
                          isSelected
                            ? "ring-2 ring-[#17464C] ring-offset-2 ring-offset-(--card-bg)"
                            : ""
                        }`}
                      >
                        {isSelected ? (
                          <Check
                            size={15}
                            className={
                              isPlain ? "text-(--text-primary)" : "text-white"
                            }
                          />
                        ) : (
                          <span
                            className={`text-xs font-bold ${isPlain ? "text-(--text-secondary)" : "text-white"}`}
                          >
                            Aa
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Text Editor / Live Preview */}
          <div
            className={`mt-4 overflow-hidden rounded-2xl transition-all duration-200 ${
              hasBackground
                ? `${selectedBackground.className} flex min-h-56 items-center justify-center px-6 py-8`
                : "min-h-36 bg-transparent"
            }`}
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={
                hasBackground
                  ? "Write a bold thought..."
                  : "What's on your mind?"
              }
              rows={hasBackground ? 3 : 5}
              className={`w-full bg-transparent p-4 outline-none transition-all ${
                hasBackground
                  ? "resize-none text-center text-xl font-bold leading-snug tracking-tight text-white drop-shadow-xs placeholder:font-semibold placeholder:text-white/75 sm:text-2xl"
                  : "min-h-32 resize-y text-[15px] leading-7 text-(--text-primary) placeholder:text-(--text-secondary)"
              }`}
            />
          </div>

          {/* Image Preview */}
          {preview && (
            <div className="relative mt-4 overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-secondary)">
              <Image
                src={preview}
                alt="Post image preview"
                width={900}
                height={600}
                unoptimized
                className="max-h-80 w-full object-contain"
              />

              <button
                type="button"
                onClick={removeImage}
                aria-label="Remove image"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* Add to Post */}
          <div className="mt-5 flex items-center justify-between rounded-xl border border-(--border-color) p-3">
            <span className="text-sm font-semibold text-(--text-primary)">
              Add to your post
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label="Add image"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-green-600 transition hover:bg-(--bg-secondary)"
              >
                <ImagePlus size={21} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowEmoji(!showEmoji);
                  setShowAudience(false);
                }}
                aria-label="Open emoji picker"
                className={`flex h-10 w-10 items-center justify-center rounded-lg transition hover:bg-(--bg-secondary) ${
                  showEmoji
                    ? "bg-(--bg-secondary) text-[#17464C]"
                    : "text-yellow-600"
                }`}
              >
                <Smile size={21} />
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleImage(e.target.files?.[0])}
            />
          </div>

          {/* Emoji Picker */}
          {showEmoji && (
            <div className="mt-3 overflow-hidden rounded-xl border border-(--border-color)">
              <EmojiPicker
                onEmojiClick={handleEmoji}
                width="100%"
                height={350}
                searchPlaceHolder="Search all emojis..."
                previewConfig={{ showPreview: false }}
                lazyLoadEmojis
              />

              {/* Animated Emoji Loader */}
              {emojiLoading && (
                <div className="flex items-center justify-center gap-2 border-t border-(--border-color) py-3">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#17464C]"
                        style={{ animationDelay: `${dot * 150}ms` }}
                      />
                    ))}
                  </span>
                  <span className="text-xs text-(--text-secondary)">
                    Loading emojis...
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-(--border-color) bg-(--card-bg) p-5">
          <button
            type="button"
            disabled={!content.trim() && !image}
            onClick={handlePost}
            className="w-full rounded-xl bg-[#17464C] py-3 text-sm font-semibold text-white transition hover:bg-[#10383D] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Publish Post
          </button>
        </div>
      </div>
    </div>
  );
}
