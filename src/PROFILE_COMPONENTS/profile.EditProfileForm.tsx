"use client";

import {
  BookOpen,
  Check,
  ChevronDown,
  Eye,
  Globe2,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { LANGUAGE_OPTIONS } from "@/PROFILE_COMPONENTS/General_Settings";
import { SettingsDropdown } from "@/PROFILE_COMPONENTS/settings.SettingsSections";
import type {
  EditProfileTab,
  EditProfileFormProps,
  ProfileEditFieldProps,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/EditProfilePage";
import type { ProfileSocialLink } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/ProfilePage";
import {
  COUNTRIES,
  getCountryNames,
  getServerCountryNames,
  subscribeToCountryNames,
} from "@/COMPONENTS/UI/CountryCodeSelect";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { useState, useSyncExternalStore } from "react";

const getPhoneCountry = (phone: string) => {
  const parsedCountry = parsePhoneNumberFromString(phone)?.country;
  const normalizedPhone = phone.replace(/\s/g, "");
  return (
    COUNTRIES.find(({ country }) => country === parsedCountry) ??
    COUNTRIES.find(({ code }) => normalizedPhone.startsWith(code)) ??
    COUNTRIES.find(({ country }) => country === "BD") ??
    COUNTRIES[0]
  );
};

const TABS: EditProfileTab[] = [
  { id: "personal", label: "Personal Info", Icon: UserRound },
  { id: "academic", label: "Academic Info", Icon: GraduationCap },
  { id: "preferences", label: "Preferences", Icon: Settings },
  { id: "social", label: "Social Links", Icon: Link2 },
];

const inputClassName =
  "h-11 w-full rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 text-sm font-medium text-(--text-primary) shadow-sm outline-none transition placeholder:text-(--text-secondary) hover:border-(--accent-color) focus-visible:border-(--accent-color) focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-2 dark:[color-scheme:dark]";

const Field = ({
  label,
  htmlFor,
  required = false,
  children,
}: ProfileEditFieldProps) => {
  return (
    <div className="min-w-0 space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-semibold text-(--text-primary)"
      >
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </label>
      {children}
    </div>
  );
};
const EditProfileForm = ({
  form,
  activeTab,
  onTabChange,
  onUpdateField,
  onSubmit,
  onReset,
  saved,
  saveError,
}: EditProfileFormProps) => {
  const selectClassName = `${inputClassName} appearance-none pr-10`;
  const countryNames = useSyncExternalStore(
    subscribeToCountryNames,
    getCountryNames,
    getServerCountryNames,
  );
  const countryNameMap = getCountryNames();
  const selectedCountry = COUNTRIES.find(
    ({ country }) =>
      country === form.country || countryNameMap[country] === form.country,
  );
  const [phoneCountry, setPhoneCountry] = useState(() =>
    getPhoneCountry(form.phone),
  );
  const phoneInputValue = form.phone.trimStart().startsWith(phoneCountry.code)
    ? form.phone.trimStart().slice(phoneCountry.code.length).trimStart()
    : form.phone;

  const updateSocialLink = (id: string, patch: Partial<ProfileSocialLink>) => {
    onUpdateField(
      "socialLinks",
      form.socialLinks.map((link) =>
        link.id === id ? { ...link, ...patch } : link,
      ),
    );
  };

  const addSocialLink = () => {
    onUpdateField("socialLinks", [
      ...form.socialLinks,
      {
        id: crypto.randomUUID(),
        platform: "",
        url: "",
      },
    ]);
  };

  const removeSocialLink = (id: string) => {
    onUpdateField(
      "socialLinks",
      form.socialLinks.filter((link) => link.id !== id),
    );
  };

  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-(--border-color) bg-(--card-bg) shadow-sm transition-colors">
      <div className="border-b border-(--border-color) px-3 pt-3 sm:px-5 sm:pt-5">
        <div
          role="tablist"
          aria-label="Profile sections"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={active}
                aria-controls={`panel-${id}`}
                onClick={() => onTabChange(id)}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-t-xl border border-b-0 px-2.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-transparent bg-(--card-bg) text-(--accent-color) shadow-sm"
                    : "border-transparent bg-(--page-bg) text-(--text-secondary) hover:bg-(--card-bg)"
                }`}
                style={
                  active
                    ? {
                        borderColor: "var(--accent-color)",
                        boxShadow: "inset 0 -3px 0 var(--accent-color)",
                      }
                    : undefined
                }
              >
                <Icon className="size-4 shrink-0 sm:size-4.5" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form id="edit-profile-form" onSubmit={onSubmit}>
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className="px-4 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6 lg:px-7"
        >
          <div className="mb-5">
            <h2 className="text-xl font-bold tracking-tight">
              {TABS.find((tab) => tab.id === activeTab)?.label}
            </h2>
            <p className="mt-1 text-sm text-(--text-secondary)">
              {activeTab === "personal" && "Tell us about yourself"}
              {activeTab === "academic" &&
                "Share your education and areas of interest"}
              {activeTab === "preferences" &&
                "Choose how you want to use your profile"}
              {activeTab === "social" &&
                "Add links to help others find you online"}
            </p>
          </div>

          {activeTab === "personal" && (
            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field label="Full Name" htmlFor="fullName" required>
                <input
                  id="fullName"
                  className={inputClassName}
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(event) =>
                    onUpdateField("fullName", event.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Email Address" htmlFor="email" required>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4.25 -translate-y-1/2 text-(--accent-color)" />
                  <input
                    id="email"
                    type="email"
                    className={`${inputClassName} pl-10`}
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) =>
                      onUpdateField("email", event.target.value)
                    }
                    required
                  />
                </div>
              </Field>
              <Field label="Phone Number" htmlFor="phone" required>
                <div className="flex h-11 min-w-0 overflow-hidden rounded-xl border border-(--border-color) bg-(--card-bg) shadow-sm transition focus-within:border-(--accent-color) focus-within:ring-2 focus-within:ring-(--accent-color) focus-within:ring-offset-2">
                  <div className="relative flex min-w-0 shrink-0 items-center gap-1.5 border-r border-(--border-color) px-2.5">
                    <span
                      className={`fi fi-${phoneCountry.country.toLowerCase()} shrink-0`}
                      aria-hidden="true"
                    />
                    <select
                      aria-label="Phone country code"
                      value={phoneCountry.country}
                      onChange={(event) => {
                        const selected = COUNTRIES.find(
                          ({ country }) => country === event.target.value,
                        );
                        if (!selected) return;

                        setPhoneCountry(selected);
                        onUpdateField(
                          "phone",
                          [selected.code, phoneInputValue]
                            .filter(Boolean)
                            .join(" "),
                        );
                      }}
                      className="max-w-40 cursor-pointer pl-6 appearance-none bg-transparent pr-4 text-xs font-medium text-(--text-primary) outline-none sm:text-sm "
                    >
                      {COUNTRIES.map(({ country, code }) => (
                        <option key={country} value={country}>
                          {countryNames[country] || country} ({code})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-1 size-3 text-(--text-secondary)" />
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    className="h-full min-w-0 flex-1 bg-transparent px-3  text-sm font-medium text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
                    autoComplete="tel-national"
                    value={phoneInputValue}
                    onChange={(event) =>
                      onUpdateField(
                        "phone",
                        [phoneCountry.code, event.target.value]
                          .filter(Boolean)
                          .join(" "),
                      )
                    }
                    required
                  />
                </div>
              </Field>
              <Field label="Date of Birth" htmlFor="dateOfBirth" required>
                <input
                  id="dateOfBirth"
                  type="date"
                  className={inputClassName}
                  value={form.dateOfBirth}
                  onChange={(event) =>
                    onUpdateField("dateOfBirth", event.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Country" htmlFor="country" required>
                <div
                  className={`${inputClassName} relative flex items-center gap-2.5 pr-10 focus-within:border-(--accent-color) focus-within:ring-2 focus-within:ring-(--accent-color) focus-within:ring-offset-2`}
                >
                  {selectedCountry ? (
                    <span
                      className={`fi fi-${selectedCountry.country.toLowerCase()} shrink-0`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Globe2 className="size-4 shrink-0 text-(--accent-color)" />
                  )}
                  <select
                    id="country"
                    className="h-full min-w-0 flex-1 appearance-none cursor-pointer bg-(--bg-primary) pl-6 text-sm font-medium text-(--text-primary) outline-none"
                    value={selectedCountry?.country ?? ""}
                    onChange={(event) => {
                      const selected = COUNTRIES.find(
                        ({ country }) => country === event.target.value,
                      );

                      if (selected) {
                        onUpdateField(
                          "country",
                          countryNameMap[selected.country] || selected.country,
                        );
                      }
                    }}
                    required
                  >
                    <option
                      value=""
                      disabled
                      className="bg-white text-gray-900"
                    >
                      Select country
                    </option>

                    {COUNTRIES.map(({ country }) => (
                      <option
                        key={country}
                        value={country}
                        className="bg-white text-gray-900"
                      >
                        {countryNames[country] || country}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none  absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-(--text-secondary)" />
                </div>
              </Field>
              <Field label="City" htmlFor="city" required>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4.25 -translate-y-1/2 text-(--accent-color)" />
                  <input
                    id="city"
                    className={`${inputClassName} pl-10`}
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(event) =>
                      onUpdateField("city", event.target.value)
                    }
                    required
                  />
                </div>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Bio / About Me" htmlFor="bio">
                  <div className="relative">
                    <textarea
                      id="bio"
                      rows={3}
                      maxLength={500}
                      className={`${inputClassName} h-auto min-h-24 resize-y px-3.5 py-3 pb-7 leading-relaxed`}
                      value={form.bio}
                      onChange={(event) =>
                        onUpdateField("bio", event.target.value)
                      }
                      placeholder="Tell people a little about yourself..."
                    />
                    <span className="pointer-events-none absolute bottom-2.5 right-3 text-[length:var(--font-size-11)] text-(--text-secondary)">
                      {form.bio.length}/500
                    </span>
                  </div>
                </Field>
              </div>
              <div className="flex flex-col justify-center gap-1 border-t border-(--border-color) pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex size-9 items-center justify-center rounded-full text-(--accent-color)"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--accent-color) 10%, transparent)",
                    }}
                  >
                    <Eye className="size-4.5" />
                  </span>
                  <div>
                    <label
                      htmlFor="visibility"
                      className="block text-sm font-semibold"
                    >
                      Profile Visibility
                    </label>
                    <p className="text-xs text-(--text-secondary)">
                      Who can see your profile?
                    </p>
                  </div>
                </div>
                <div className="relative mt-2 sm:mt-0 sm:w-48">
                  <select
                    id="visibility"
                    className={selectClassName}
                    value={form.visibility}
                    onChange={(event) =>
                      onUpdateField("visibility", event.target.value)
                    }
                  >
                    <option>Everyone</option>
                    <option>Students only</option>
                    <option>Only me</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-(--text-secondary)" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "academic" && (
            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field label="Education Level" htmlFor="studyLevel">
                <div className="relative">
                  <select
                    id="studyLevel"
                    className={selectClassName}
                    value={form.studyLevel}
                    onChange={(event) =>
                      onUpdateField("studyLevel", event.target.value)
                    }
                  >
                    <option value="kindergarten">Kindergarten (KG)</option>
                    <option value="primary_school">Primary School</option>
                    <option value="middle_school">Middle School</option>
                    <option value="high_school">High School</option>
                    <option value="associate_degree">Associate Degree</option>
                    <option value="bachelors_degree">
                      Bachelor&apos;s Degree
                    </option>
                    <option value="masters_degree">Master&apos;s Degree</option>
                    <option value="doctoral_degree">Doctoral Degree</option>
                    <option value="other">Other</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-(--text-secondary)" />
                </div>
              </Field>
              <Field label="Field of Study" htmlFor="fieldOfStudy">
                <input
                  id="fieldOfStudy"
                  className={inputClassName}
                  placeholder="e.g. Computer Science"
                  value={form.fieldOfStudy}
                  onChange={(event) =>
                    onUpdateField("fieldOfStudy", event.target.value)
                  }
                />
              </Field>
              <Field label="University / Institution" htmlFor="university">
                <div className="relative">
                  <BookOpen className="pointer-events-none absolute left-3.5 top-1/2 size-4.25 -translate-y-1/2 text-(--accent-color)" />
                  <input
                    id="university"
                    className={`${inputClassName} pl-10`}
                    autoComplete="organization"
                    placeholder="Your university"
                    value={form.university}
                    onChange={(event) =>
                      onUpdateField("university", event.target.value)
                    }
                  />
                </div>
              </Field>
              <Field label="Department" htmlFor="department">
                <input
                  id="department"
                  className={inputClassName}
                  placeholder="e.g. Computer Science & Engineering"
                  value={form.department}
                  onChange={(event) =>
                    onUpdateField("department", event.target.value)
                  }
                />
              </Field>
              <Field label="Student ID" htmlFor="studentId">
                <input
                  id="studentId"
                  className={inputClassName}
                  placeholder="Your student ID"
                  value={form.studentId}
                  onChange={(event) =>
                    onUpdateField("studentId", event.target.value)
                  }
                />
              </Field>
              <Field label="Academic Year & Semester" htmlFor="academicPeriod">
                <input
                  id="academicPeriod"
                  className={inputClassName}
                  placeholder="e.g. 2025 - Fall Semester"
                  value={form.academicPeriod}
                  onChange={(event) =>
                    onUpdateField("academicPeriod", event.target.value)
                  }
                />
              </Field>
              <Field label="GPA / CGPA" htmlFor="gpa">
                <input
                  id="gpa"
                  className={inputClassName}
                  placeholder="e.g. 3.87 / 4.00"
                  value={form.gpa}
                  onChange={(event) => onUpdateField("gpa", event.target.value)}
                />
              </Field>
              <Field label="Expected Graduation Year" htmlFor="graduationYear">
                <input
                  id="graduationYear"
                  type="number"
                  min="2000"
                  max="2100"
                  className={inputClassName}
                  placeholder="e.g. 2027"
                  value={form.graduationYear}
                  onChange={(event) =>
                    onUpdateField("graduationYear", event.target.value)
                  }
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Academic Interests" htmlFor="interests">
                  <textarea
                    id="interests"
                    rows={3}
                    className={`${inputClassName} h-auto resize-y py-3`}
                    placeholder="What subjects or topics interest you?"
                    value={form.interests}
                    onChange={(event) =>
                      onUpdateField("interests", event.target.value)
                    }
                  />
                </Field>
              </div>
            </div>
          )}

          {activeTab === "preferences" && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-(--border-color) bg-(--page-bg) p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-(--accent-color)"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--accent-color) 10%, transparent)",
                    }}
                  >
                    <ShieldCheck className="size-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold">
                      Profile visibility
                    </h3>
                    <p className="mt-1 text-sm text-(--text-secondary)">
                      Choose who can view your profile and connect with you.
                    </p>
                    <div className="relative mt-4 max-w-sm">
                      <select
                        aria-label="Profile visibility"
                        className={selectClassName}
                        value={form.visibility}
                        onChange={(event) =>
                          onUpdateField("visibility", event.target.value)
                        }
                      >
                        <option>Everyone</option>
                        <option>Students only</option>
                        <option>Only me</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-(--text-secondary)" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-(--border-color) bg-(--page-bg) p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-(--accent-color)"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--accent-color) 10%, transparent)",
                    }}
                  >
                    <Globe2 className="size-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold">Language</h3>
                    <p className="mt-1 text-sm text-(--text-secondary)">
                      Select your preferred language for learning updates.
                    </p>
                    <div className="relative mt-4 max-w-sm">
                      <SettingsDropdown
                        label="Preferred language"
                        value={form.language}
                        options={LANGUAGE_OPTIONS.map(({ label }) => ({
                          value: label,
                          label,
                        }))}
                        onChange={(value) => onUpdateField("language", value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-(--border-color) p-4 transition hover:bg-(--page-bg) sm:p-5">
                <input
                  type="checkbox"
                  checked={form.emailUpdates}
                  onChange={(event) =>
                    onUpdateField("emailUpdates", event.target.checked)
                  }
                  className="mt-0.5 size-4 accent-(--accent-color)"
                />
                <span>
                  <span className="block text-sm font-semibold">
                    Learning updates
                  </span>
                  <span className="mt-1 block text-sm text-(--text-secondary)">
                    Send me recommendations, scholarship news, and learning
                    updates by email.
                  </span>
                </span>
              </label>
            </div>
          )}

          {activeTab === "social" && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-semibold">Social profiles</h3>
                  <p className="mt-1 text-xs text-(--text-secondary)">
                    Add any platform and its profile URL.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addSocialLink}
                  className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 text-sm font-medium text-(--accent-color) shadow-sm transition hover:border-(--accent-color) hover:bg-(--page-bg)"
                >
                  <Plus className="size-4" />
                  Add social link
                </button>
              </div>

              {form.socialLinks.length === 0 ? (
                <p className="rounded-xl border border-dashed border-(--border-color) px-4 py-6 text-center text-sm text-(--text-secondary)">
                  No social links added yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {form.socialLinks.map((link, index) => {
                    const platformId = `social-platform-${link.id}`;
                    const urlId = `social-url-${link.id}`;

                    return (
                      <div
                        key={link.id}
                        className="rounded-xl border border-(--border-color) bg-(--card-bg) p-3 sm:p-4"
                      >
                        <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]">
                          <Field label="Platform" htmlFor={platformId}>
                            <input
                              id={platformId}
                              type="text"
                              className={inputClassName}
                              placeholder="e.g. TikTok"
                              value={link.platform}
                              onChange={(event) =>
                                updateSocialLink(link.id, {
                                  platform: event.target.value,
                                })
                              }
                            />
                          </Field>
                          <Field label="Profile URL" htmlFor={urlId}>
                            <div className="relative">
                              <Link2 className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-(--accent-color)" />
                              <input
                                id={urlId}
                                type="url"
                                className={`${inputClassName} pl-10`}
                                placeholder="https://..."
                                value={link.url}
                                onChange={(event) =>
                                  updateSocialLink(link.id, {
                                    url: event.target.value,
                                  })
                                }
                              />
                            </div>
                          </Field>
                          <button
                            type="button"
                            onClick={() => removeSocialLink(link.id)}
                            aria-label={`Remove social link ${index + 1}`}
                            className="inline-flex size-11 items-center justify-center rounded-xl border border-(--border-color) text-(--text-secondary) transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <p className="rounded-xl bg-(--page-bg) px-3.5 py-3 text-xs leading-relaxed text-(--text-secondary)">
                Social links are optional. Only add profiles you want other
                students to see.
              </p>
            </div>
          )}
        </div>

        <footer className="flex flex-col-reverse gap-3 border-t border-(--border-color) px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-7">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-xl border border-(--border-color) bg-(--card-bg) px-3.5 text-sm font-medium text-(--text-primary) shadow-sm transition hover:border-(--accent-color) hover:bg-(--page-bg)"
          >
            <RotateCcw className="size-4" />
            Reset Changes
          </button>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:gap-3">
            {saved && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400"
              >
                <Check className="size-4" />
                Changes saved
              </span>
            )}
            {saveError && (
              <span
                role="alert"
                className="text-sm font-medium text-rose-700 dark:text-rose-400"
              >
                {saveError}
              </span>
            )}
            <Link
              href="/profile"
              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--card-bg) px-5 text-sm font-medium text-(--text-primary) shadow-sm transition hover:border-(--accent-color) hover:bg-(--page-bg)"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              style={{ backgroundColor: "var(--accent-color)" }}
            >
              <Save className="size-4" />
              Save Changes
            </button>
          </div>
        </footer>
      </form>
    </section>
  );
};

export default EditProfileForm;
