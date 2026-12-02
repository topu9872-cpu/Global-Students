"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Circle,
  Lightbulb,
  UserRound,
} from "lucide-react";
import EditProfileForm from "@/PROFILE_COMPONENTS/profile.EditProfileForm";
import type {
  EditProfileTabId,
  ProfileFieldUpdater,
  ProfileForm,
} from "@/PROFILE_COMPONENTS/Profile_Types/EditProfilePage";
import {
  getProfileSnapshot,
  parseProfileSocialLinks,
  PROFILE_STORAGE_KEY,
  PROFILE_UPDATED_EVENT,
  subscribeToProfile,
} from "@/PROFILE_COMPONENTS/ProfileStorage";
import { MdOutlineCancel } from "react-icons/md";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80";

const DEFAULT_PROFILE: ProfileForm = {
  fullName: "Mehedi Hasan Topu",
  email: "mehedi.topu@gmail.com",
  phone: "+880 1712 345678",
  dateOfBirth: "2002-11-14",
  country: "Bangladesh",
  city: "Dhaka",
  bio: "I'm Mehedi Hasan Topu, a passionate student who loves to learn new technologies, explore global opportunities, and build a better future.",
  photo: "",
  university: "Dhaka University",
  studyLevel: "Bachelor's degree",
  fieldOfStudy: "Computer Science",
  department: "Computer Science & Engineering",
  studentId: "DU-CS-2025-001234",
  academicPeriod: "2025 - Fall Semester",
  gpa: "3.87 / 4.00",
  graduationYear: "",
  interests: "Technology, scholarships, studying abroad",
  visibility: "Everyone",
  language: "English",
  emailUpdates: true,
  socialLinks: [],
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const parseProfile = (value: string): ProfileForm => {
  if (!value) return DEFAULT_PROFILE;

  try {
    const parsed: unknown = JSON.parse(value);
    if (!isRecord(parsed)) return DEFAULT_PROFILE;

    const restored = { ...DEFAULT_PROFILE };
    const stringFields: (keyof Omit<
      ProfileForm,
      "emailUpdates" | "socialLinks"
    >)[] = [
      "fullName",
      "email",
      "phone",
      "dateOfBirth",
      "country",
      "city",
      "bio",
      "photo",
      "university",
      "studyLevel",
      "fieldOfStudy",
      "department",
      "studentId",
      "academicPeriod",
      "gpa",
      "graduationYear",
      "interests",
      "visibility",
      "language",
    ];
    for (const key of stringFields) {
      if (typeof parsed[key] === "string") {
        Object.assign(restored, { [key]: parsed[key] });
      }
    }
    if (typeof parsed.emailUpdates === "boolean") {
      restored.emailUpdates = parsed.emailUpdates;
    }
    restored.socialLinks = parseProfileSocialLinks(parsed);
    return restored;
  } catch (error) {
    console.error("Failed to load profile details:", error);
    return DEFAULT_PROFILE;
  }
};

const EditProfilePage = () => {
  const router = useRouter();
  const profileSnapshot = useSyncExternalStore(
    subscribeToProfile,
    getProfileSnapshot,
    () => "",
  );
  const storedProfile = useMemo(
    () => parseProfile(profileSnapshot),
    [profileSnapshot],
  );
  const [formOverride, setFormOverride] = useState<ProfileForm | null>(null);
  const form = formOverride ?? storedProfile;
  const [activeTab, setActiveTab] = useState<EditProfileTabId>("personal");
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [photoError, setPhotoError] = useState("");
  const photoInputRef = useRef<HTMLInputElement>(null);

  const updateField: ProfileFieldUpdater = (key, value) => {
    setFormOverride((current) => ({ ...(current ?? form), [key]: value }));
    setSaved(false);
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Choose an image file to update your photo.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPhotoError("Your photo must be smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField("photo", reader.result);
        setPhotoError("");
      }
    };
    reader.onerror = () => {
      setPhotoError("We couldn't read that photo. Please try another file.");
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(form));
      window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT));
      setFormOverride(null);
      setSaved(true);
      setSaveError("");
    } catch (error) {
      console.error("Failed to save profile details:", error);
      setSaved(false);
      setSaveError("Your changes couldn't be saved. Please try again.");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const requiredFields = [
      form.fullName,
      form.email,
      form.phone,
      form.dateOfBirth,
      form.country,
      form.city,
    ];
    if (requiredFields.some((value) => !value.trim())) {
      setActiveTab("personal");
      setSaveError("Complete the required personal information before saving.");
      return;
    }
    handleSave();
  };

  const resetChanges = () => {
    setFormOverride(null);
    setSaved(false);
    setSaveError("");
    setPhotoError("");
    if (photoInputRef.current) photoInputRef.current.value = "";
  };

  const completionFields = [
    form.fullName,
    form.email,
    form.phone,
    form.dateOfBirth,
    form.country,
    form.city,
    form.bio,
    form.fieldOfStudy,
  ];
  const completion = Math.round(
    (completionFields.filter((value) => value.trim().length > 0).length /
      completionFields.length) *
      100,
  );

  return (
    <main className="min-h-screen bg-(--page-bg) px-4 py-6 font-sans text-(--text-primary) transition-colors sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div
              onClick={() => router.back()}
              aria-label="Back to profile"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-(--border-color) bg-(--card-bg) text-(--text-secondary) shadow-sm transition hover:-translate-x-0.5 hover:text-(--accent-color)"
            >
              <ArrowLeft className="size-5" />
            </div>
            <div
              className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
              style={{ backgroundColor: "var(--accent-color)" }}
            >
              <UserRound className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-[26px]">
                Edit Profile
              </h1>
              <p className="mt-1 text-sm font-medium text-(--text-secondary)">
                Update your personal information and preferences
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 self-start rounded-full border border-(--border-color) bg-(--card-bg) px-4 py-2.5 text-xs font-medium text-(--text-secondary) shadow-sm sm:self-auto sm:text-sm">
            <span aria-hidden="true">☀️</span>
            <span>
              Keep your profile up to date for a better learning experience!
            </span>
          </div>
        </header>

        <div className="grid items-start gap-4 lg:grid-cols-[270px_minmax(0,1fr)] xl:gap-5">
          <aside className="rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-sm transition-colors sm:p-5">
            <div className="flex flex-col items-center rounded-2xl bg-(--background-secondary) px-4 pb-4 pt-5">
              <div className="relative mb-2">
                <div className="relative size-36 overflow-hidden rounded-full border-[5px] border-(--accent-color) bg-(--background-secondary) shadow-md">
                  <Image
                    src={form.photo || DEFAULT_AVATAR}
                    alt={`${form.fullName || "Your"} profile photo`}
                    width={144}
                    height={144}
                    unoptimized
                    className="size-full object-cover"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  aria-label="Choose a profile photo"
                  className="absolute bottom-0 right-0 flex size-11 items-center justify-center rounded-full border-4 border-(--accent-color) bg-(--accent-color) text-white shadow-md transition hover:scale-105"
                >
                  <Camera className="size-5" />
                </button>

                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="sr-only"
                  aria-label="Upload profile photo"
                />
              </div>

              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                className="mt-1 text-sm font-semibold text-(--text-primary) underline-offset-4 hover:underline"
              >
                Change Photo
              </button>

              <p className="mt-1 text-xs text-(--text-secondary)">
                JPG, PNG or WebP (max 2 MB)
              </p>

              {photoError && (
                <p
                  role="alert"
                  className="mt-2 text-center text-xs text-rose-600"
                >
                  {photoError}
                </p>
              )}
            </div>

            <section
              aria-labelledby="completion-title"
              className="mt-4 rounded-2xl border border-(--border-color) bg-(--background-secondary) p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="completion-title"
                  className="text-sm font-bold text-(--text-primary)"
                >
                  Profile Completion
                </h2>
                <span className="text-sm font-bold text-(--text-secondary)">
                  {completion}%
                </span>
              </div>

              <div
                className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-(--border-color)"
                role="progressbar"
                aria-label="Profile completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={completion}
              >
                <div
                  className="h-full rounded-full bg-(--accent-color) transition-[width]"
                  style={{ width: `${completion}%` }}
                />
              </div>

              <ul className="mt-3 space-y-2 text-xs text-(--text-secondary)">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-(--accent-color)" />
                  Basic Information
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-(--accent-color)" />
                  Academic Details
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-(--accent-color)" />
                  Profile Picture
                </li>
                <li className="flex items-center gap-2">
                  <MdOutlineCancel className="size-4 shrink-0 text-red-400" />
                  Social Links
                </li>
                <li className="flex items-center gap-2">
                  <MdOutlineCancel className="size-4 shrink-0 text-red-400" />
                  About Me
                </li>
              </ul>
            </section>

            <div className="mt-4 flex gap-3 rounded-2xl border border-(--border-color) bg-(--background-secondary) p-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-(--border-color) bg-(--card-bg) text-(--accent-color) shadow-sm">
                <Lightbulb className="size-5 text-yellow-400" />
              </span>

              <div>
                <h2 className="text-sm font-bold text-(--text-primary)">Tip</h2>
                <p className="mt-1 text-xs leading-relaxed text-(--text-secondary)">
                  A complete profile helps you get better recommendations and
                  opportunities.
                </p>
              </div>
            </div>
          </aside>

          <EditProfileForm
            form={form}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onUpdateField={updateField}
            onSubmit={handleSubmit}
            onReset={resetChanges}
            saved={saved}
            saveError={saveError}
          />
        </div>
      </div>
    </main>
  );
};

export default EditProfilePage;
