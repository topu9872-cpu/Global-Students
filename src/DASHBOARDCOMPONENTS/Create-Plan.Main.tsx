"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Rocket, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import type {
  PlanFormData,
  PlanEditGoal,
  SubjectOption,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/CreatePlan";
import { saveLearningGoalUpdate } from "./Learning-Plan.GoalChanges";
import OneByOneBack from "@/COMPONENTS/Shere/One_by_one_back";
import CreatePlanScheduleReview, {
  WEEK_DAYS,
} from "./Create-Plan.ScheduleReview";
import CreatePlanSetupStep, {
  AVAILABLE_SUBJECTS,
} from "./Create-Plan.SetupStep";

type CreateStudyPlanWizardProps = {
  editGoal?: PlanEditGoal | null;
};

function toDateInputValue(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function CreateStudyPlanWizard({
  editGoal = null,
}: CreateStudyPlanWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [subjectsList, setSubjectsList] =
    useState<SubjectOption[]>(AVAILABLE_SUBJECTS);
  const [isAddingSubject, setIsAddingSubject] = useState(false);
  const [customSubjectName, setCustomSubjectName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [formData, setFormData] = useState<PlanFormData>({
    planName: editGoal?.title ?? "",
    planType: "Academic",
    studyGoal: "",
    targetCompletionDate: editGoal
      ? toDateInputValue(editGoal.targetDate)
      : "",
    description: "",
    selectedSubjects: [
      {
        subjectId: "mathematics",
        name: "Mathematics",
        iconKey: "math",
        goal: "Complete Syllabus",
        targetDate: "Dec 31, 2025",
      },
      {
        subjectId: "physics",
        name: "Physics",
        iconKey: "physics",
        goal: "80%+ Score",
        targetDate: "Dec 31, 2025",
      },
      {
        subjectId: "english",
        name: "English",
        iconKey: "english",
        goal: "Improve Skills",
        targetDate: "Dec 31, 2025",
      },
    ],
    studyDays: ["mon", "tue", "wed", "thu", "fri"],
    dailyStudyHours: "2 - 4 Hours",
    preferredStudyTime: "Morning (8:00 AM - 12:00 PM)",
    breakDuration: "15 Minutes",
    reminders: {
      browserNotifications: true,
      emailReminders: true,
      studySessionAlerts: true,
    },
  });

  // Toggle subject selection in Step 1
  const toggleSubject = (subject: SubjectOption) => {
    const exists = formData.selectedSubjects.some(
      (s) => s.subjectId === subject.id,
    );
    if (exists) {
      setFormData((prev) => ({
        ...prev,
        selectedSubjects: prev.selectedSubjects.filter(
          (s) => s.subjectId !== subject.id,
        ),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        selectedSubjects: [
          ...prev.selectedSubjects,
          {
            subjectId: subject.id,
            name: subject.name,
            iconKey: subject.iconKey,
            goal: subject.defaultGoal,
            targetDate: "Dec 31, 2025",
          },
        ],
      }));
    }
  };

  // Add a custom subject pill
  const handleAddCustomSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customSubjectName.trim();
    if (!trimmed) return;

    const newId = trimmed.toLowerCase().replace(/\s+/g, "-");
    const newSubject: SubjectOption = {
      id: newId,
      name: trimmed,
      iconKey: "custom",
      defaultGoal: "Complete Syllabus",
    };

    setSubjectsList((prev) => [...prev, newSubject]);
    setFormData((prev) => ({
      ...prev,
      selectedSubjects: [
        ...prev.selectedSubjects,
        {
          subjectId: newId,
          name: trimmed,
          iconKey: "custom",
          goal: "Complete Syllabus",
          targetDate: "Dec 31, 2025",
        },
      ],
    }));
    setCustomSubjectName("");
    setIsAddingSubject(false);
  };

  // Update per-subject goal or date
  const updateSubjectGoal = (
    subjectId: string,
    field: "goal" | "targetDate",
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      selectedSubjects: prev.selectedSubjects.map((s) =>
        s.subjectId === subjectId ? { ...s, [field]: value } : s,
      ),
    }));
  };

  // Remove subject from goal table
  const removeSubjectGoal = (subjectId: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedSubjects: prev.selectedSubjects.filter(
        (s) => s.subjectId !== subjectId,
      ),
    }));
  };

  // Toggle study day in Step 2
  const toggleStudyDay = (dayId: string) => {
    setFormData((prev) => {
      const exists = prev.studyDays.includes(dayId);
      return {
        ...prev,
        studyDays: exists
          ? prev.studyDays.filter((d) => d !== dayId)
          : [...prev.studyDays, dayId],
      };
    });
  };

  // Format study day range summary (e.g., "Mon - Fri")
  const formatStudyDaysSummary = () => {
    if (formData.studyDays.length === 0) return "No days selected";
    if (
      formData.studyDays.length === 5 &&
      ["mon", "tue", "wed", "thu", "fri"].every((d) =>
        formData.studyDays.includes(d),
      )
    ) {
      return "Mon - Fri";
    }
    return WEEK_DAYS.filter((d) => formData.studyDays.includes(d.id))
      .map((d) => d.day)
      .join(", ");
  };

  const handleFinalSubmit = () => {
    if (editGoal) {
      const title = formData.planName.trim();
      const targetDate = formData.targetCompletionDate.trim();
      if (!title || !targetDate) {
        setSubmitError("Enter a plan name and target completion date.");
        return;
      }

      setSubmitError("");
      saveLearningGoalUpdate(editGoal.id, {
        title,
        targetDate,
        progress: editGoal.progress,
      });

      const query = new URLSearchParams({
        title,
        targetDate,
        progress: String(editGoal.progress),
      });
      router.push(
        `/learning-plan/goals/${encodeURIComponent(editGoal.id)}?${query.toString()}`,
      );
      return;
    }

    setSubmitError("");
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-(--page-bg) flex items-center justify-center p-6">
        <div className="bg-(--card-bg) rounded-3xl max-w-md w-full p-8 text-center shadow-sm border border-(--border-color) space-y-4">
          <div className="w-16 h-16 rounded-full bg-(--accent-soft) text-(--accent-color) flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-(--text-primary)">
            Study Plan Created!
          </h2>
          <p className="text-sm text-(--text-secondary)">
            <span className="font-bold text-(--text-primary)">
              {formData.planName || "My 6-Month Study Plan"}
            </span>{" "}
            is ready with {formData.selectedSubjects.length} subjects scheduled
            across {formData.studyDays.length} study days.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setStep(1);
            }}
            className="mt-4 w-full py-3 rounded-full bg-(--accent-color) hover:brightness-90 text-white font-bold text-sm transition"
          >
            Back to Plan Setup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-(--page-bg) text-(--text-primary) font-sans pb-12">
      {/* TOP STEPPER BAR */}
      <div className="bg-(--card-bg) backdrop-blur-xs border-b border-(--border-color)">
        <div className="max-w-330 mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <OneByOneBack />

            {/* Step 1 Indicator */}
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex min-w-0 items-center gap-3 text-left"
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition ${
                  step === 1
                    ? "bg-(--accent-color) text-white"
                    : "bg-(--accent-soft) text-(--accent-color)"
                }`}
              >
                {step > 1 ? <Check className="w-4 h-4 stroke-3" /> : "1"}
              </span>
              <div>
                <p className="text-sm font-extrabold text-(--text-primary)">
                  Plan Setup
                </p>
                <p className="text-xs text-(--text-secondary)">
                  Basic Info + Subjects &amp; Goals
                </p>
              </div>
            </button>

            {/* Connector Line */}
            <div className="hidden sm:block w-16 md:w-24 h-px bg-(--border-color)" />

            {/* Step 2 Indicator */}
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex min-w-0 items-center gap-3 text-left"
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition ${
                  step === 2
                    ? "bg-(--accent-color) text-white"
                    : "bg-(--card-bg) border-2 border-(--border-color) text-(--text-secondary)"
                }`}
              >
                2
              </span>
              <div>
                <p
                  className={`text-sm font-extrabold ${
                    step === 2
                      ? "text-(--text-primary)"
                      : "text-(--text-secondary)"
                  }`}
                >
                  Schedule &amp; Review
                </p>
                <p className="text-xs text-(--text-secondary)">
                  Preferences + Final Review
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-330 mx-auto px-6 pt-6">
        {step === 1 ? (
          <CreatePlanSetupStep
            formData={formData}
            setFormData={setFormData}
            subjectsList={subjectsList}
            isAddingSubject={isAddingSubject}
            setIsAddingSubject={setIsAddingSubject}
            customSubjectName={customSubjectName}
            setCustomSubjectName={setCustomSubjectName}
            handleAddCustomSubject={handleAddCustomSubject}
            toggleSubject={toggleSubject}
            updateSubjectGoal={updateSubjectGoal}
            removeSubjectGoal={removeSubjectGoal}
          />
        ) : (
          <CreatePlanScheduleReview
            formData={formData}
            setFormData={setFormData}
            toggleStudyDay={toggleStudyDay}
            formatStudyDaysSummary={formatStudyDaysSummary}
            setStep={setStep}
          />
        )}

        {/* BOTTOM NAVIGATION FOOTER */}
        <footer className="mt-8 pt-5 border-t border-(--border-color) flex items-center justify-between">
          <button
            type="button"
            onClick={() => (step === 2 ? setStep(1) : window.history.back())}
            className="px-6 py-2.5 rounded-full bg-(--card-bg) border border-(--border-color) hover:bg-(--accent-soft) text-xs font-extrabold text-(--text-primary) flex items-center gap-2 shadow-2xs transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {step === 1 ? (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-7 py-3 rounded-full bg-(--accent-color) hover:brightness-90 text-white text-xs font-extrabold flex items-center gap-2 shadow-sm transition"
            >
              Next: Schedule &amp; Review
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinalSubmit}
              className="px-7 py-3 rounded-full bg-(--accent-color) hover:brightness-90 text-white text-xs font-extrabold flex items-center gap-2 shadow-sm transition"
            >
              <Rocket className="w-4 h-4 text-white/80" />
              {editGoal ? "Save Changes" : "Create My Plan"}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </footer>
        {submitError && (
          <p className="mt-3 text-right text-sm font-medium text-red-600">
            {submitError}
          </p>
        )}
      </main>
    </div>
  );
}
