"use client";

import { useState } from "react";
import { Search, ChevronDown, MessageCircle, HelpCircle } from "lucide-react";

const faqCategories = [
  {
    title: "Getting Started",
    questions: [
      {
        question: "What is Global Students?",
        answer:
          "Global Students is an all-in-one student platform designed to help students learn, stay organized, build productive habits, and discover opportunities.",
      },
      {
        question: "How do I create an account?",
        answer:
          "Click Register, provide the required information, and follow the instructions to create your account.",
      },
      {
        question: "Is Global Students free to use?",
        answer:
          "Global Students offers free features and may also provide optional premium plans with additional benefits.",
      },
    ],
  },
  {
    title: "Account & Security",
    questions: [
      {
        question: "How can I reset my password?",
        answer:
          "Go to the login page, select Forgot Password, and follow the password reset instructions sent to your registered email.",
      },
      {
        question: "Can I change my profile information?",
        answer:
          "Yes. Visit your profile settings to update your personal information and preferences.",
      },
      {
        question: "Can I delete my account?",
        answer:
          "You can request account deletion through your account settings or by contacting our support team.",
      },
    ],
  },
  {
    title: "Study & Productivity",
    questions: [
      {
        question: "What is the Study Planner?",
        answer:
          "The Study Planner helps you organize subjects, chapters, learning tasks, and study schedules in one place.",
      },
      {
        question: "How does the Focus Timer work?",
        answer:
          "The Focus Timer helps you concentrate on your tasks through dedicated focus sessions and scheduled breaks.",
      },
      {
        question: "Can I track my daily habits?",
        answer:
          "Yes. You can build habits, track your progress, and monitor your consistency over time.",
      },
      {
        question: "What is the AI Study Planner?",
        answer:
          "The AI Study Planner can help suggest study schedules and organize learning activities based on your goals.",
      },
    ],
  },
  {
    title: "Plans & Payments",
    questions: [
      {
        question: "How can I upgrade my plan?",
        answer:
          "Visit the pricing page, select your preferred plan, and follow the checkout instructions.",
      },
      {
        question: "Can I cancel my subscription?",
        answer:
          "Subscription management and cancellation options will be available through your account billing settings.",
      },
    ],
  },
  {
    title: "Notifications & Language",
    questions: [
      {
        question: "Can I receive study reminders?",
        answer:
          "Yes. You can manage your study reminders and notification preferences through notification settings.",
      },
      {
        question: "Does Global Students support multiple languages?",
        answer:
          "Global Students is designed to support multiple languages so students from different countries can use the platform comfortably.",
      },
    ],
  },
];

const FAQPage=()=> {
  const [search, setSearch] = useState("");
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (item) =>
          item.question.toLowerCase().includes(search.toLowerCase()) ||
          item.answer.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <HelpCircle size={22} />
          </div>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
            Frequently Asked Questions
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Find answers to common questions about Global Students.
          </p>
        </div>

        {/* Search */}
        <div className="mt-7 flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all duration-200 focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-sky-100/70">
          <Search size={19} className="shrink-0 text-sky-500" />

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveQuestion(null);
            }}
            placeholder="Search your question..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Questions */}
        <div className="mt-10 space-y-9">
          {filteredCategories.map((category) => (
            <section key={category.title}>
              <h2 className="mb-4 text-base font-semibold text-slate-900">
                {category.title}
              </h2>

              <div className="overflow-hidden rounded-xl border border-slate-100">
                {category.questions.map((item) => {
                  const isOpen = activeQuestion === item.question;

                  return (
                    <div
                      key={item.question}
                      className="border-b border-slate-100 last:border-b-0"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveQuestion(isOpen ? null : item.question)
                        }
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-sky-50/50"
                      >
                        <span
                          className={`text-sm font-medium transition-colors ${
                            isOpen ? "text-sky-700" : "text-slate-700"
                          }`}
                        >
                          {item.question}
                        </span>

                        <ChevronDown
                          size={18}
                          className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-sky-600" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 text-sm leading-7 text-slate-500">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {filteredCategories.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-200 px-5 py-12 text-center">
              <Search className="mx-auto text-slate-300" size={25} />
              <p className="mt-3 text-sm font-medium text-slate-700">
                No questions found
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try searching with different keywords.
              </p>
            </div>
          )}
        </div>

        {/* Contact */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-sky-100 bg-sky-50/50 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Still have questions?
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Can't find the answer you're looking for?
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white transition-all duration-200 hover:bg-sky-700 hover:shadow-md hover:shadow-sky-200 active:scale-95"
          >
            <MessageCircle size={16} />
            Contact Support
          </a>
        </div>
      </div>
    </main>
  );
}
export default FAQPage