"use client";

import type { Dispatch, SetStateAction } from "react";
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Coffee,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  Pencil,
  Sun,
} from "lucide-react";
import type { PlanFormData, StudyDayOption } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/CreatePlan";

export const WEEK_DAYS: StudyDayOption[] = [
  { id: "mon", day: "Mon" },
  { id: "tue", day: "Tue" },
  { id: "wed", day: "Wed" },
  { id: "thu", day: "Thu" },
  { id: "fri", day: "Fri" },
  { id: "sat", day: "Sat" },
  { id: "sun", day: "Sun" },
];

interface CreatePlanScheduleReviewProps {
  formData: PlanFormData;
  setFormData: Dispatch<SetStateAction<PlanFormData>>;
  toggleStudyDay: (dayId: string) => void;
  formatStudyDaysSummary: () => string;
  setStep: Dispatch<SetStateAction<1 | 2>>;
}

export default function CreatePlanScheduleReview({
  formData,
  setFormData,
  toggleStudyDay,
  formatStudyDaysSummary,
  setStep,
}: CreatePlanScheduleReviewProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-12 lg:gap-6">
      {/* LEFT CARD: SCHEDULE & PREFERENCES (7 Cols) */}
      <section className="space-y-4 rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-sm sm:p-5 md:col-span-7">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-(--border-color) pb-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-color)">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-(--text-primary)">
              Schedule &amp; Preferences
            </h2>
            <p className="mt-0.5 text-xs text-(--text-secondary)">
              Set your weekly study routine and reminders.
            </p>
          </div>
        </div>

        {/* Study Days + Daily Study Hours */}
        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12">
          {/* Study Days (7 Cols) */}
          <div className="sm:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-(--accent-color)" />
                <h3 className="text-sm font-bold text-(--text-primary)">
                  Study Days
                </h3>
              </div>
              <span className="rounded-full bg-(--accent-soft) px-2 py-0.5 text-[length:var(--font-size-11)] font-semibold text-(--accent-color)">
                {formData.studyDays.length} of 7 selected
              </span>
            </div>

            <div
              className="mt-2 grid grid-cols-7 gap-1"
              role="group"
              aria-label="Choose study days"
            >
              {WEEK_DAYS.map((d) => {
                const active = formData.studyDays.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-label={`Study on ${d.day}`}
                    aria-pressed={active}
                    onClick={() => toggleStudyDay(d.id)}
                    className={`flex h-9 items-center justify-center gap-1 rounded-lg border px-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color) focus-visible:ring-offset-1 ${
                      active
                        ? "border-(--accent-color) bg-(--accent-color) text-white shadow-sm"
                        : "border-(--border-color) bg-(--page-bg) text-(--text-primary) hover:border-(--accent-color) hover:bg-(--accent-soft)"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                        active
                          ? "bg-white text-(--accent-color)"
                          : "border border-(--border-color) bg-(--card-bg)"
                      }`}
                    >
                      {active && <Check className="h-2.5 w-2.5 stroke-3" />}
                    </span>
                    <span className="text-[length:var(--font-size-10)] font-bold sm:text-xs">
                      {d.day}
                    </span>
                  </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Daily Study Hours (5 Cols) */}
                    <div className="sm:col-span-5">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-(--accent-color)" />
                        <h3 className="text-xs font-extrabold text-(--text-primary)">
                          Daily Study Hours
                        </h3>
                      </div>
                      <p className="mb-2 mt-0.5 text-[length:var(--font-size-11)] text-(--text-secondary)">
                        How many hours per day?
                      </p>

                      <div className="relative">
                        <Clock className="w-4 h-4 text-(--text-primary) absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={formData.dailyStudyHours}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              dailyStudyHours: e.target.value,
                            })
                          }
                          className="w-full cursor-pointer rounded-xl border border-(--border-color) bg-(--page-bg) py-2.5 pl-10 pr-4 text-xs font-semibold text-(--text-primary) outline-none transition focus:border-(--accent-color) focus:ring-2 focus:ring-(--accent-soft)"
                        >
                          <option value="1 - 2 Hours">1 - 2 Hours</option>
                          <option value="2 - 4 Hours">2 - 4 Hours</option>
                          <option value="4 - 6 Hours">4 - 6 Hours</option>
                          <option value="6+ Hours">6+ Hours</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Preferred Study Time + Break Duration */}
                  <div className="grid grid-cols-2 gap-3 border-t border-(--border-color) pt-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Sun className="w-4 h-4 text-(--accent-color)" />
                        <h3 className="text-xs font-extrabold text-(--text-primary)">
                          Preferred Study Time
                        </h3>
                      </div>
                      <p className="mb-2 mt-0.5 text-[length:var(--font-size-11)] text-(--text-secondary)">
                        Your ideal study time
                      </p>
                      <div className="relative">
                        <Sun className="w-4 h-4 text-(--accent-color) absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={formData.preferredStudyTime}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              preferredStudyTime: e.target.value,
                            })
                          }
                          className="w-full cursor-pointer rounded-xl border border-(--border-color) bg-(--page-bg) py-2.5 pl-10 pr-4 text-xs font-semibold text-(--text-primary) outline-none transition focus:border-(--accent-color) focus:ring-2 focus:ring-(--accent-soft)"
                        >
                          <option value="Morning (8:00 AM - 12:00 PM)">
                            Morning (8:00 AM - 12:00 PM)
                          </option>
                          <option value="Afternoon (1:00 PM - 5:00 PM)">
                            Afternoon (1:00 PM - 5:00 PM)
                          </option>
                          <option value="Evening (6:00 PM - 10:00 PM)">
                            Evening (6:00 PM - 10:00 PM)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <Coffee className="w-4 h-4 text-(--accent-color)" />
                        <h3 className="text-xs font-extrabold text-(--text-primary)">
                          Break Duration
                        </h3>
                      </div>
                      <p className="mb-2 mt-0.5 text-[length:var(--font-size-11)] text-(--text-secondary)">
                        Break between study sessions
                      </p>
                      <select
                        value={formData.breakDuration}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            breakDuration: e.target.value,
                          })
                        }
                        className="w-full cursor-pointer rounded-xl border border-(--border-color) bg-(--page-bg) px-4 py-2.5 text-xs font-semibold text-(--text-primary) outline-none transition focus:border-(--accent-color) focus:ring-2 focus:ring-(--accent-soft)"
                      >
                        <option value="5 Minutes">5 Minutes</option>
                        <option value="10 Minutes">10 Minutes</option>
                        <option value="15 Minutes">15 Minutes</option>
                        <option value="30 Minutes">30 Minutes</option>
                      </select>
                    </div>
                  </div>

                  {/* Reminder Settings + Stay on Track Card */}
                  <div className="grid grid-cols-1 items-start gap-4 border-t border-(--border-color) pt-3 md:grid-cols-12">
                    {/* Toggles (7 Cols) */}
                    <div className="space-y-2 md:col-span-7">
                      <div>
                        <div className="flex items-center gap-2">
                          <Bell className="h-4 w-4 text-(--accent-color)" />
                          <h3 className="text-sm font-bold text-(--text-primary)">
                            Reminder Settings
                          </h3>
                        </div>
                        <p className="mt-0.5 text-[length:var(--font-size-11)] text-(--text-secondary)">
                          Get notified about your study plan
                        </p>
                      </div>

                      {/* Toggle 1: Browser Notifications */}
                      <div className="flex items-center justify-between border-t border-(--border-color) py-1.5">
                        <div className="flex items-center gap-2.5 text-xs font-semibold text-(--text-primary)">
                          <Bell className="w-4 h-4 text-(--text-secondary)" />
                          <span>Browser Notifications</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              reminders: {
                                ...prev.reminders,
                                browserNotifications:
                                  !prev.reminders.browserNotifications,
                              },
                            }))
                          }
                          className={`w-11 h-6 rounded-full p-0.5 transition ${
                            formData.reminders.browserNotifications
                              ? "bg-(--accent-color)"
                              : "bg-(--border-color)"
                          }`}
                        >
                          <span
                            className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                              formData.reminders.browserNotifications
                                ? "translate-x-5"
                                : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Toggle 2: Email Reminders */}
                      <div className="flex items-center justify-between border-t border-(--border-color) py-1.5">
                        <div className="flex items-center gap-2.5 text-xs font-semibold text-(--text-primary)">
                          <Mail className="w-4 h-4 text-(--text-secondary)" />
                          <span>Email Reminders</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              reminders: {
                                ...prev.reminders,
                                emailReminders: !prev.reminders.emailReminders,
                              },
                            }))
                          }
                          className={`w-11 h-6 rounded-full p-0.5 transition ${
                            formData.reminders.emailReminders
                              ? "bg-(--accent-color)"
                              : "bg-(--border-color)"
                          }`}
                        >
                          <span
                            className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                              formData.reminders.emailReminders
                                ? "translate-x-5"
                                : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Toggle 3: Study Session Alerts */}
                      <div className="flex items-center justify-between border-t border-(--border-color) py-1.5">
                        <div className="flex items-center gap-2.5 text-xs font-semibold text-(--text-primary)">
                          <Globe className="w-4 h-4 text-(--text-secondary)" />
                          <span>Study Session Alerts</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              reminders: {
                                ...prev.reminders,
                                studySessionAlerts:
                                  !prev.reminders.studySessionAlerts,
                              },
                            }))
                          }
                          className={`w-11 h-6 rounded-full p-0.5 transition ${
                            formData.reminders.studySessionAlerts
                              ? "bg-(--accent-color)"
                              : "bg-(--border-color)"
                          }`}
                        >
                          <span
                            className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                              formData.reminders.studySessionAlerts
                                ? "translate-x-5"
                                : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Stay on Track Callout Box (5 Cols) */}
                    <div className="flex items-center gap-2.5 rounded-xl border border-(--border-color) bg-(--accent-soft) p-3 md:col-span-5">
                      <Bell className="h-4 w-4 shrink-0 text-(--accent-color)" />
                      <p className="text-xs leading-relaxed text-(--text-secondary)">
                        Timely reminders help you stay on track.
                      </p>
                    </div>
                  </div>
                </section>

                {/* RIGHT CARD: REVIEW & CREATE (5 Cols) */}
                <section className="space-y-3 rounded-2xl border border-(--border-color) bg-(--card-bg) p-4 shadow-sm md:col-span-5 lg:sticky lg:top-6">
                  {/* Header */}
                  <div className="flex items-center gap-2.5 border-b border-(--border-color) pb-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-color)">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-(--text-primary)">
                        Review &amp; Create
                      </h2>
                    </div>
                  </div>

                  {/* Box 1: Plan Summary */}
                  <div className="space-y-2 rounded-xl border border-(--border-color) bg-(--page-bg) p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <FileText className="h-3.5 w-3.5 text-(--accent-color)" />
                        <h3 className="text-xs font-bold text-(--text-primary)">
                          Plan Summary
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1 rounded-lg border border-(--border-color) bg-(--card-bg) px-2 py-1 text-[length:var(--font-size-11)] font-semibold text-(--text-primary) transition hover:border-(--accent-color) hover:text-(--accent-color) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color)"
                      >
                        <Pencil className="h-3 w-3 text-(--accent-color)" />
                        Edit
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                      <div className="min-w-0">
                        <span className="block text-[length:var(--font-size-10)] font-medium text-(--text-secondary)">
                          Name
                        </span>
                        <span className="mt-0.5 block wrap-break-word text-xs font-semibold text-(--text-primary)">
                          {formData.planName || "My 6-Month Study Plan"}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <span className="block text-[length:var(--font-size-10)] font-medium text-(--text-secondary)">
                          Type
                        </span>
                        <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded-full bg-(--accent-soft) px-2 py-0.5 text-[length:var(--font-size-11)] font-semibold text-(--accent-color)">
                          <GraduationCap className="h-3 w-3" />
                          {formData.planType}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <span className="block text-[length:var(--font-size-10)] font-medium text-(--text-secondary)">
                          Goal
                        </span>
                        <span className="mt-0.5 block wrap-break-word text-xs font-semibold text-(--text-primary)">
                          {formData.studyGoal || "Complete my degree preparation"}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <span className="block text-[length:var(--font-size-10)] font-medium text-(--text-secondary)">
                          Target
                        </span>
                        <span className="mt-0.5 flex items-start gap-1 text-xs font-semibold text-(--text-primary)">
                          <Calendar className="mt-0.5 h-3 w-3 shrink-0 text-(--accent-color)" />
                          {formData.targetCompletionDate || "Dec 31, 2025"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Box 2: Selected Subjects */}
                  <div className="rounded-xl border border-(--border-color) bg-(--page-bg) p-3">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-3.5 w-3.5 text-(--accent-color)" />
                        <h3 className="text-xs font-bold text-(--text-primary)">
                          Selected Subjects
                        </h3>
                      </div>
                      <span className="text-xs font-medium text-(--text-secondary)">
                        {formData.selectedSubjects.length}
                      </span>
                    </div>

                    {formData.selectedSubjects.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {formData.selectedSubjects.slice(0, 3).map((subj) => (
                          <span
                            key={subj.subjectId}
                            className="rounded-full border border-(--border-color) bg-(--card-bg) px-2.5 py-1 text-[length:var(--font-size-11)] font-semibold text-(--text-primary)"
                          >
                            {subj.name}
                          </span>
                        ))}
                        {formData.selectedSubjects.length > 3 && (
                          <span className="rounded-full bg-(--accent-soft) px-2.5 py-1 text-[length:var(--font-size-11)] font-semibold text-(--accent-color)">
                            +{formData.selectedSubjects.length - 3} more
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-(--text-secondary)">
                        No subjects selected yet.
                      </p>
                    )}
                  </div>

                  {/* Box 3: Your Study Schedule */}
                  <div className="space-y-2 rounded-xl border border-(--border-color) bg-(--page-bg) p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-(--accent-color)" />
                        <h3 className="text-xs font-bold text-(--text-primary)">
                          Study Schedule
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-(--text-primary)">
                      <Clock className="h-3.5 w-3.5 text-(--accent-color)" />
                      <span>{formData.dailyStudyHours} daily</span>
                      <span className="text-(--text-secondary)">·</span>
                      <span>{formData.studyDays.length} days</span>
                      <span className="text-(--text-secondary)">·</span>
                      <span>{formatStudyDaysSummary()}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--font-size-11)] text-(--text-secondary)">
                      <Sun className="h-3.5 w-3.5 shrink-0 text-(--accent-color)" />
                      <span>{formData.preferredStudyTime}</span>
                      <span>·</span>
                      <span>{formData.breakDuration.replace("Minutes", "min")} break</span>
                    </div>
                  </div>
                </section>
              </div>
  );
}
