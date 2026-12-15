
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
} from "lucide-react";

type Audience = "Public" | "Followers" | "Only me";

type PostBackground = {
  id: string;
  label: string;
  className: string;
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
  { id: "none", label: "Default", className: "bg-(--bg-secondary)" },
  { id: "teal", label: "Teal", className: "bg-[#17464C]" },
  { id: "blue", label: "Blue", className: "bg-[#2563EB]" },
  { id: "purple", label: "Purple", className: "bg-[#7048A8]" },
  { id: "pink", label: "Pink", className: "bg-[#BE185D]" },
  { id: "orange", label: "Orange", className: "bg-[#C65D20]" },
  { id: "dark", label: "Dark", className: "bg-[#20242B]" },
  {
    id: "ocean",
    label: "Ocean",
    className: "bg-gradient-to-br from-[#17464C] to-[#0077B6]",
  },
  {
    id: "sunset",
    label: "Sunset",
    className: "bg-gradient-to-br from-[#F97316] to-[#BE185D]",
  },
  {
    id: "night",
    label: "Night",
    className: "bg-gradient-to-br from-[#312E81] to-[#111827]",
  },
];

const audienceOptions = [
  { value: "Public" as const, icon: Globe, description: "Anyone can see this" },
  { value: "Followers" as const, icon: Users, description: "Your followers only" },
  { value: "Only me" as const, icon: Lock, description: "Only you can see this" },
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

  const hasBackground = background !== "none";

  const handleImage = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;

    setPreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return URL.createObjectURL(file);
    });

    setImage(file);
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

          {/* Text Background Selector */}
          <div className="mt-5">
            <div className="mb-3 flex items-center gap-2">
              <Type size={16} className="text-(--text-secondary)" />
              <span className="text-sm font-semibold text-(--text-primary)">
                Text background
              </span>
              <span className="text-xs text-(--text-secondary)">
                (Optional)
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {backgrounds.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  title={item.label}
                  aria-label={`${item.label} background`}
                  onClick={() => setBackground(item.id)}
                  className={`relative h-8 w-8 rounded-lg ${item.className} transition hover:scale-105 ${
                    background === item.id
                      ? "ring-2 ring-[#17464C] ring-offset-2 ring-offset-(--card-bg)"
                      : "border border-(--border-color)"
                  }`}
                >
                  {background === item.id && (
                    <Check
                      size={15}
                      className={`absolute inset-0 m-auto ${
                        item.id === "none"
                          ? "text-(--text-primary)"
                          : "text-white"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Text Editor / Live Preview */}
          <div
            className={`mt-4 min-h-40 overflow-hidden rounded-xl transition-all ${
              hasBackground
                ? `${selectedBackground.className} flex items-center justify-center p-6`
                : "bg-transparent"
            }`}
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              rows={5}
              className={`min-h-36 w-full resize-y bg-transparent text-[15px] leading-7 outline-none placeholder:opacity-70 ${
                hasBackground
                  ? "min-h-32 resize-none text-center text-xl font-bold text-white placeholder:text-white/70"
                  : "text-(--text-primary) placeholder:text-(--text-secondary)"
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
