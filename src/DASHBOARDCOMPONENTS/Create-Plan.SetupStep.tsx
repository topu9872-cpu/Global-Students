"use client";

import type { Dispatch, FormEvent, SetStateAction } from "react";
import {
  Atom,
  BookOpen,
  Calendar,
  Calculator,
  Check,
  Code2,
  FileText,
  FlaskConical,
  GraduationCap,
  Briefcase,
  Leaf,
  Pencil,
  Plus,
  Star,
  Target,
  Trash2,
} from "lucide-react";
import type {
  PlanFormData,
  PlanType,
  SubjectOption,
} from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/CreatePlan";

export const AVAILABLE_SUBJECTS: SubjectOption[] = [
  {
    id: "mathematics",
    name: "Mathematics",
    iconKey: "math",
    defaultGoal: "Complete Syllabus",
  },
  {
    id: "physics",
    name: "Physics",
    iconKey: "physics",
    defaultGoal: "80%+ Score",
  },
  {
    id: "english",
    name: "English",
    iconKey: "english",
    defaultGoal: "Improve Skills",
  },
  {
    id: "programming",
    name: "Programming",
    iconKey: "code",
    defaultGoal: "Build Projects",
  },
  {
    id: "chemistry",
    name: "Chemistry",
    iconKey: "chemistry",
    defaultGoal: "Complete Syllabus",
  },
  {
    id: "biology",
    name: "Biology",
    iconKey: "biology",
    defaultGoal: "Master Concepts",
  },
];

const GOAL_OPTIONS = [
  "Complete Syllabus",
  "80%+ Score",
  "Improve Skills",
  "Build Projects",
  "Master Concepts",
  "Exam Readiness",
];

const MAIN_STUDY_GOALS = [
  "Complete my degree preparation",
  "Ace upcoming semester finals",
  "Master full-stack development",
  "Prepare for competitive exams",
  "Improve daily study consistency",
];

function SubjectIcon({
  iconKey,
  className = "w-4 h-4",
}: {
  iconKey: SubjectOption["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "math":
      return <Calculator className={`${className} text-(--accent-color)`} />;
    case "physics":
      return <Atom className={`${className} text-(--accent-color)`} />;
    case "english":
      return <BookOpen className={`${className} text-(--accent-color)`} />;
    case "code":
      return <Code2 className={`${className} text-(--accent-color)`} />;
    case "chemistry":
      return <FlaskConical className={`${className} text-(--accent-color)`} />;
    case "biology":
      return <Leaf className={`${className} text-(--accent-color)`} />;
    default:
      return <BookOpen className={`${className} text-(--accent-color)`} />;
  }
}

interface CreatePlanSetupStepProps {
  formData: PlanFormData;
  setFormData: Dispatch<SetStateAction<PlanFormData>>;
  subjectsList: SubjectOption[];
  isAddingSubject: boolean;
  setIsAddingSubject: (isAdding: boolean) => void;
  customSubjectName: string;
  setCustomSubjectName: (name: string) => void;
  handleAddCustomSubject: (event: FormEvent<HTMLFormElement>) => void;
  toggleSubject: (subject: SubjectOption) => void;
  updateSubjectGoal: (
    subjectId: string,
    field: "goal" | "targetDate",
    value: string,
  ) => void;
  removeSubjectGoal: (subjectId: string) => void;
}

export default function CreatePlanSetupStep({
  formData,
  setFormData,
  subjectsList,
  isAddingSubject,
  setIsAddingSubject,
  customSubjectName,
  setCustomSubjectName,
  handleAddCustomSubject,
  toggleSubject,
  updateSubjectGoal,
  removeSubjectGoal,
}: CreatePlanSetupStepProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT CARD: BASIC INFORMATION (5 Cols) */}
      <section className="lg:col-span-5 bg-(--card-bg) rounded-3xl p-7 shadow-[0_2px_12px_rgba(20,37,61,0.03)] border border-(--border-color) space-y-5">
        {/* Card Header */}
        <div className="flex items-start gap-3.5 pb-4 border-b border-(--border-color)">
          <div className="w-11 h-11 rounded-xl bg-(--accent-color) text-white flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-(--text-primary)">
              Basic Information
            </h2>
            <p className="text-xs text-(--text-secondary) mt-0.5">
              Give your plan a name and set your study goal.
            </p>
          </div>
        </div>

        {/* Plan Name */}
        <div>
          <label className="block text-xs font-extrabold text-(--text-primary) mb-2">
            Plan Name <span className="text-[#D9534F]">*</span>
          </label>
          <div className="relative">
            <Pencil className="w-4 h-4 text-(--text-secondary) absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={formData.planName}
              onChange={(e) =>
                setFormData({ ...formData, planName: e.target.value })
              }
              placeholder="e.g. My 6-Month Study Plan"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-(--page-bg) border border-(--border-color) text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none focus:border-(--accent-color) focus:bg-(--card-bg) transition"
            />
          </div>
        </div>

        {/* Plan Type */}
        <div>
          <label className="block text-xs font-extrabold text-(--text-primary) mb-2">
            Plan Type <span className="text-[#D9534F]">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(["Academic", "Career"] as PlanType[]).map((type) => {
              const active = formData.planType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, planType: type })}
                  className={`py-3 px-4 rounded-xl border text-sm font-bold flex items-center justify-center gap-2.5 transition ${
                    active
                      ? "bg-(--accent-color) border-(--accent-color) text-white shadow-xs"
                      : "bg-(--page-bg) border-(--border-color) text-(--text-primary) hover:bg-(--accent-soft)"
                  }`}
                >
                  {type === "Academic" ? (
                    <GraduationCap className="w-4 h-4" />
                  ) : (
                    <Briefcase className="w-4 h-4" />
                  )}
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Study Goal */}
        <div>
          <label className="block text-xs font-extrabold text-(--text-primary) mb-2">
            Study Goal <span className="text-[#D9534F]">*</span>
          </label>
          <div className="relative">
            <Target className="w-4 h-4 text-(--accent-color) absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={formData.studyGoal}
              onChange={(e) =>
                setFormData({ ...formData, studyGoal: e.target.value })
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-(--page-bg) border border-(--border-color) text-sm text-(--text-primary) focus:outline-none focus:border-(--accent-color) focus:bg-(--card-bg) transition appearance-none"
            >
              <option value="">Select your main goal</option>
              {MAIN_STUDY_GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Target Completion Date */}
        <div>
          <label className="block text-xs font-extrabold text-(--text-primary) mb-2">
            Target Completion Date <span className="text-[#D9534F]">*</span>
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-(--accent-color) absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              onFocus={(e) => (e.target.type = "date")}
              onBlur={(e) => {
                if (!e.target.value) e.target.type = "text";
              }}
              value={formData.targetCompletionDate}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  targetCompletionDate: e.target.value,
                })
              }
              placeholder="Select date"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-(--page-bg) border border-(--border-color) text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none focus:border-(--accent-color) focus:bg-(--card-bg) transition"
            />
          </div>
        </div>

        {/* Description (Optional) */}
        <div>
          <label className="block text-xs font-extrabold text-(--text-primary) mb-2">
            Description (Optional)
          </label>
          <div className="relative">
            <Pencil className="w-4 h-4 text-(--text-secondary) absolute left-3.5 top-3" />
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Add a short description about your plan..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-(--page-bg) border border-(--border-color) text-sm text-(--text-primary) placeholder:text-(--text-secondary) focus:outline-none focus:border-(--accent-color) focus:bg-(--card-bg) transition resize-y"
            />
          </div>
        </div>
      </section>

      {/* RIGHT CARD: SUBJECTS & GOALS (7 Cols) */}
      <section className="lg:col-span-7 bg-(--card-bg) rounded-3xl p-7 shadow-[0_2px_12px_rgba(20,37,61,0.03)] border border-(--border-color) flex flex-col justify-between">
        <div>
          {/* Card Header */}
          <div className="flex items-start gap-3.5 pb-4 border-b border-(--border-color)">
            <div className="w-11 h-11 rounded-full bg-(--accent-soft) text-(--accent-color) flex items-center justify-center shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-(--text-primary)">
                Subjects &amp; Goals
              </h2>
              <p className="text-xs text-(--text-secondary) mt-0.5">
                Select your subjects and set individual goals.
              </p>
            </div>
          </div>

          {/* Subject Selector Header */}
          <div className="flex items-center justify-between mt-5 mb-3">
            <label className="text-xs font-extrabold text-(--text-primary)">
              Select Subjects / Courses{" "}
              <span className="text-[#D9534F]">*</span>
            </label>
            <button
              type="button"
              onClick={() => setIsAddingSubject(!isAddingSubject)}
              className="text-xs font-extrabold text-(--accent-color) hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Subject
            </button>
          </div>

          {/* Inline Custom Subject Input */}
          {isAddingSubject && (
            <form
              onSubmit={handleAddCustomSubject}
              className="mb-3 flex items-center gap-2"
            >
              <input
                type="text"
                value={customSubjectName}
                onChange={(e) => setCustomSubjectName(e.target.value)}
                placeholder="Enter new subject name..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-(--border-color) text-xs focus:outline-none focus:border-(--accent-color)"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-(--accent-color) text-white text-xs font-bold"
              >
                Add
              </button>
            </form>
          )}

          {/* 3x2 Subject Checkbox Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {subjectsList.map((subj) => {
              const isChecked = formData.selectedSubjects.some(
                (s) => s.subjectId === subj.id,
              );
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => toggleSubject(subj)}
                  className={`px-3.5 py-3 rounded-xl border flex items-center gap-2.5 text-left transition ${
                    isChecked
                      ? "bg-(--accent-soft) border-(--accent-color)"
                      : "bg-(--card-bg) border-(--border-color) hover:border-(--border-color)"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-sm flex items-center justify-center shrink-0 transition ${
                      isChecked
                        ? "bg-(--accent-color) text-white"
                        : "border border-(--border-color) bg-(--card-bg)"
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-3" />}
                  </span>
                  <SubjectIcon iconKey={subj.iconKey} />
                  <span className="text-xs font-bold text-(--text-primary) truncate">
                    {subj.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Soft Green Info Banner */}
          <div className="mt-5 px-4 py-2.5 rounded-xl bg-(--accent-soft) flex items-center gap-2.5">
            <Star className="w-4 h-4 text-(--accent-color) fill-(--accent-color) shrink-0" />
            <span className="text-xs font-bold text-(--text-primary)">
              Set your goal for each subject
            </span>
          </div>

          {/* Per-Subject Goal Table */}
          <div className="mt-4">
            <div className="grid grid-cols-12 gap-3 px-2 pb-2 text-xs font-extrabold text-(--text-primary) border-b border-(--border-color)">
              <div className="col-span-4">Subject</div>
              <div className="col-span-4">Goal</div>
              <div className="col-span-4">Target Completion</div>
            </div>

            <div className="divide-y divide-(--border-color) max-h-58 overflow-y-auto">
              {formData.selectedSubjects.length === 0 ? (
                <p className="py-6 text-center text-xs text-(--text-secondary)">
                  Select at least one subject above to set goals.
                </p>
              ) : (
                formData.selectedSubjects.map((item) => (
                  <div
                    key={item.subjectId}
                    className="grid grid-cols-12 gap-3 items-center py-3 px-2"
                  >
                    {/* Subject Name */}
                    <div className="col-span-4 flex items-center gap-2.5 min-w-0">
                      <SubjectIcon iconKey={item.iconKey} />
                      <span className="text-xs font-bold text-(--text-primary) truncate">
                        {item.name}
                      </span>
                    </div>

                    {/* Goal Dropdown */}
                    <div className="col-span-4">
                      <select
                        value={item.goal}
                        onChange={(e) =>
                          updateSubjectGoal(
                            item.subjectId,
                            "goal",
                            e.target.value,
                          )
                        }
                        className="w-full px-2.5 py-2 rounded-lg bg-(--page-bg) border border-(--border-color) text-xs font-medium text-(--text-primary) focus:outline-none focus:border-(--accent-color)"
                      >
                        {GOAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Target Date + Delete */}
                    <div className="col-span-4 flex items-center gap-2">
                      <div className="relative flex-1">
                        <Calendar className="w-3.5 h-3.5 text-(--accent-color) absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={item.targetDate}
                          onChange={(e) =>
                            updateSubjectGoal(
                              item.subjectId,
                              "targetDate",
                              e.target.value,
                            )
                          }
                          className="w-full pl-8 pr-2 py-2 rounded-lg bg-(--page-bg) border border-(--border-color) text-xs font-medium text-(--text-primary) focus:outline-none focus:border-(--accent-color)"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSubjectGoal(item.subjectId)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#E06D6B] hover:bg-red-500/10 rounded-lg transition shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
