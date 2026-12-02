
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  UserRound,
  BookOpen,
  CreditCard,
  Bell,
  ShieldCheck,
  ChevronDown,
  MessageCircle,
  Sparkles,
  BriefcaseBusiness,
  Globe,
  Smartphone,
  Settings,
  GraduationCap,
  CircleHelp,
  X,
} from "lucide-react";

const categories = [
  {
    id: "account",
    icon: UserRound,
    title: "Account & Profile",
    description: "Registration, login, profile and account management.",
  },
  {
    id: "study",
    icon: BookOpen,
    title: "Study & Learning",
    description: "Study plans, subjects, tasks and learning progress.",
  },
  {
    id: "productivity",
    icon: GraduationCap,
    title: "Productivity & Habits",
    description: "Focus sessions, screen time and daily habits.",
  },
  {
    id: "ai",
    icon: Sparkles,
    title: "AI Features",
    description: "AI study planning, learning assistance and documents.",
  },
  {
    id: "opportunities",
    icon: BriefcaseBusiness,
    title: "Opportunities",
    description: "Scholarships, internships and career opportunities.",
  },
  {
    id: "billing",
    icon: CreditCard,
    title: "Plans & Payments",
    description: "Subscriptions, pricing, payments and billing.",
  },
  {
    id: "notifications",
    icon: Bell,
    title: "Notifications",
    description: "Study reminders, email and notification preferences.",
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Privacy & Security",
    description: "Data protection, privacy and account security.",
  },
  {
    id: "settings",
    icon: Settings,
    title: "App Settings",
    description: "Language, appearance and personal preferences.",
  },
  {
    id: "technical",
    icon: Smartphone,
    title: "Technical Support",
    description: "Technical issues, compatibility and troubleshooting.",
  },
];

const faqs = [
  // ACCOUNT
  {
    category: "account",
    question: "What is Global Students?",
    answer:
      "Global Students is an all-in-one student platform designed to help learners manage their academic activities, improve productivity, develop positive habits, access learning resources, and discover educational and career opportunities. Our goal is to make the student experience more organized, accessible, and productive through one connected platform.",
  },
  {
    category: "account",
    question: "How can I create a Global Students account?",
    answer:
      "Visit the registration page and enter the required information, such as your name, email address, and password. You may also be able to register using supported third-party authentication providers, such as Google, Facebook, Microsoft, or Apple. Follow the verification instructions if requested. Once registration is complete, you can access your account and personalize your student profile.",
  },
  {
    category: "account",
    question: "Can I sign up using Google, Facebook, Microsoft, or Apple?",
    answer:
      "Yes, supported social authentication providers allow you to create an account or sign in without creating a separate password through Global Students. The information shared depends on the permissions and profile information made available by the provider. If an email address is unavailable from a provider, you may be asked to provide and verify an email address separately.",
  },
  {
    category: "account",
    question: "What should I do if I forget my password?",
    answer:
      "Open the login page and select the Forgot Password option. Enter the email address associated with your account and follow the password reset instructions. Check your spam or junk folder if the email does not arrive. For security reasons, never share your password or password reset link with anyone.",
  },
  {
    category: "account",
    question: "Can I update my personal information?",
    answer:
      "Yes. You can manage available profile information through your account settings. Depending on the available features, you may be able to update your name, profile picture, country, educational information, and other preferences. Some information may require additional verification before it can be changed.",
  },
  {
    category: "account",
    question: "Can I delete my Global Students account?",
    answer:
      "You may request account deletion through the available account settings or by contacting support. Account deletion may permanently remove your profile and associated information, subject to applicable legal obligations and legitimate data retention requirements. Review the Privacy Policy before submitting a deletion request.",
  },

  // STUDY
  {
    category: "study",
    question: "What is the Study Planner?",
    answer:
      "The Study Planner helps you organize your academic activities in a structured way. You can create study plans, add subjects, organize chapters, record learning tasks, set deadlines, and monitor your progress. It is designed to help you break large academic goals into smaller, manageable activities.",
  },
  {
    category: "study",
    question: "How do I create my first study plan?",
    answer:
      "Open the Study Planner and select the option to create a new plan. Give your plan a meaningful title, choose your study goals, and add the subjects or topics you want to complete. You can then organize individual tasks, chapters, pages, and deadlines according to your schedule. Review your plan regularly and update completed tasks to keep your progress accurate.",
  },
  {
    category: "study",
    question: "Can I manually add books, chapters, and pages?",
    answer:
      "Yes. You can organize your learning activities manually by adding book names, chapter titles, page ranges, and other study tasks. This makes it easier to follow your own academic materials and track exactly what you have completed.",
  },
  {
    category: "study",
    question: "Can AI help organize my study materials?",
    answer:
      "Where supported, AI-assisted study planning can analyze submitted learning materials and suggest possible topics, chapters, or tasks. These suggestions should be reviewed and approved by you before they become part of your study plan. You remain in control of your learning schedule.",
  },
  {
    category: "study",
    question: "How can I track my study progress?",
    answer:
      "Use your study plan and task completion features to record completed, pending, and upcoming activities. Reviewing your progress regularly can help you understand your learning consistency, identify unfinished tasks, and adjust your schedule when necessary.",
  },
  {
    category: "study",
    question: "Can I change my study schedule?",
    answer:
      "Yes. You should be able to update available study tasks, deadlines, and schedules according to your changing academic responsibilities. We recommend reviewing your plan regularly so it remains realistic and manageable.",
  },

  // PRODUCTIVITY
  {
    category: "productivity",
    question: "What is the Focus Timer?",
    answer:
      "The Focus Timer is a productivity tool designed to help you concentrate on one task at a time. It allows you to organize dedicated focus sessions and breaks, reducing distractions and helping you build a consistent study routine. Choose a session length that works for you and gradually develop better concentration habits.",
  },
  {
    category: "productivity",
    question: "What is screen time tracking?",
    answer:
      "Screen time features are designed to help you become more aware of your digital habits. Depending on the device and available permissions, they may help you understand how much time you spend using applications or your device. Availability and tracking capabilities can differ between web and mobile platforms.",
  },
  {
    category: "productivity",
    question: "How can I build better daily habits?",
    answer:
      "Start by selecting a small number of realistic habits, such as reading, studying, reviewing lessons, or completing daily goals. Set achievable targets, record your progress, and maintain consistency. The habit-building features are intended to help you develop sustainable routines rather than pressure you into unrealistic schedules.",
  },
  {
    category: "productivity",
    question: "Can I receive reminders for my study tasks?",
    answer:
      "Where available, you can configure reminders for study tasks and planned activities. Depending on your device and notification permissions, reminders may be delivered through supported notification channels, including in-app, email, or mobile notifications.",
  },

  // AI
  {
    category: "ai",
    question: "What AI features are available on Global Students?",
    answer:
      "Global Students is designed to offer AI-powered educational features that may include study planning assistance, document understanding, summarization, learning support, quiz generation, and educational recommendations. Feature availability may depend on your subscription, location, platform, and current product release.",
  },
  {
    category: "ai",
    question: "Can AI create my entire study schedule?",
    answer:
      "AI can help suggest a structured study schedule based on information you provide, such as your learning goals, available time, and study materials. However, AI suggestions should be treated as recommendations rather than guaranteed academic plans. Review the suggested schedule and make adjustments based on your actual needs.",
  },
  {
    category: "ai",
    question: "Can I upload PDF documents for AI assistance?",
    answer:
      "Where PDF assistance is available, you may upload supported documents for features such as summarization, topic extraction, study suggestions, and learning assistance. Uploaded documents may be processed by Global Students and relevant service providers to deliver the requested feature. Avoid uploading documents containing sensitive personal information unless necessary.",
  },
  {
    category: "ai",
    question: "Are AI-generated answers always accurate?",
    answer:
      "No. AI-generated content can occasionally contain incorrect, incomplete, outdated, or misleading information. Always review important educational information using reliable sources, textbooks, teachers, or other appropriate references. Do not treat AI responses as a replacement for professional academic or other expert advice.",
  },
  {
    category: "ai",
    question: "Is my information used by AI services?",
    answer:
      "Information submitted to AI-powered features may be processed to generate responses and provide the requested functionality. Depending on the feature, external AI service providers may also process relevant information. Please review our Privacy Policy for details about data processing and avoid submitting passwords or unnecessary sensitive information.",
  },

  // OPPORTUNITIES
  {
    category: "opportunities",
    question: "What can I find on the Opportunities page?",
    answer:
      "The Opportunities section is designed to help students discover educational and career-related opportunities, which may include scholarships, internships, competitions, fellowships, and other learning or professional development programs.",
  },
  {
    category: "opportunities",
    question: "Are all listed opportunities available worldwide?",
    answer:
      "Not necessarily. Some opportunities may be limited by country, nationality, educational level, institution, age, or other eligibility requirements. Always review the original provider's eligibility criteria, deadlines, and application instructions before applying.",
  },
  {
    category: "opportunities",
    question: "How can I check whether an opportunity is legitimate?",
    answer:
      "Review the original organization's website, verify its contact information, read the official eligibility requirements, and check application fees and deadlines. Be careful with requests for passwords, banking information, or unnecessary personal documents. Global Students should not be treated as a guarantee that every external opportunity is legitimate or suitable.",
  },

  // BILLING
  {
    category: "billing",
    question: "Does Global Students offer free features?",
    answer:
      "Global Students is designed to provide useful student features through a free offering, alongside potential optional paid plans. The availability and limits of specific features may differ depending on the current plan and product release. Check the pricing page for the latest plan information.",
  },
  {
    category: "billing",
    question: "How can I upgrade my subscription?",
    answer:
      "Visit the pricing page, review the available subscription options, and select the plan that meets your requirements. Follow the checkout instructions to complete your purchase. Before confirming, review the price, billing period, included features, and applicable payment terms.",
  },
  {
    category: "billing",
    question: "Are subscription prices the same in every country?",
    answer:
      "Subscription pricing may vary by country or supported market to make plans more accessible to students in different regions. The applicable price, currency, taxes, and billing terms should be displayed before you complete your purchase.",
  },
  {
    category: "billing",
    question: "How can I manage or cancel my subscription?",
    answer:
      "Where subscription management is available, you can review your current plan and applicable cancellation options through account billing settings. Check the cancellation terms and renewal date before confirming any changes. If you cannot access the relevant options, contact support for assistance.",
  },
  {
    category: "billing",
    question: "What should I do if my payment fails?",
    answer:
      "First, check whether your payment method supports the transaction, whether sufficient funds are available, and whether your bank or payment provider has declined the payment. Verify the payment details and try again if appropriate. Avoid repeatedly submitting transactions if you are unsure whether a previous payment succeeded. Contact support with the transaction reference if the problem continues.",
  },

  // NOTIFICATIONS
  {
    category: "notifications",
    question: "How can I manage my notifications?",
    answer:
      "Visit your notification settings to manage the notification preferences available in your account. Depending on the supported features, you may be able to control study reminders, task alerts, account notifications, and email communication preferences.",
  },
  {
    category: "notifications",
    question: "Why am I not receiving notifications?",
    answer:
      "Check whether notifications are enabled in your Global Students settings and whether your browser or mobile device allows notifications. Also check your internet connection, email spam folder, and device notification settings. Some notification features may require additional device permissions or may not be available on every platform.",
  },
  {
    category: "notifications",
    question: "Can I turn off study reminders?",
    answer:
      "You can manage available study reminder preferences through notification settings. Turning off optional reminders should not affect essential account or security notifications that may be necessary to protect your account.",
  },

  // SECURITY
  {
    category: "security",
    question: "How does Global Students protect my information?",
    answer:
      "We aim to protect user information through appropriate technical and organizational safeguards, such as secure authentication, access restrictions, protected data transmission, and security monitoring. No internet service can guarantee absolute security, so we also encourage users to maintain strong passwords and protect their login credentials.",
  },
  {
    category: "security",
    question: "Can I check which devices are logged into my account?",
    answer:
      "Where supported, the Devices and Sessions section in your security settings allows you to review active account sessions and manage devices. If you notice an unfamiliar session, take appropriate steps to secure your account, including changing your password and ending suspicious sessions.",
  },
  {
    category: "security",
    question: "Does Global Students share my personal information?",
    answer:
      "We may share limited information with service providers when necessary to operate our services, process payments, provide authentication, deliver notifications, or support AI features. We may also disclose information when legally required. We do not sell personal information to third parties. Please review the Privacy Policy for full details.",
  },
  {
    category: "security",
    question: "What should I do if I notice suspicious account activity?",
    answer:
      "If you notice unusual account activity, change your password immediately, review active sessions, terminate sessions you do not recognize where possible, and secure the email account associated with your profile. Contact support if you believe your account has been compromised.",
  },

  // SETTINGS
  {
    category: "settings",
    question: "Can I change the language of Global Students?",
    answer:
      "Where language options are available, you can choose your preferred language through the application settings. Language availability may vary by platform and release. We aim to make Global Students accessible to learners from different countries and language backgrounds.",
  },
  {
    category: "settings",
    question: "Can I switch between light and dark mode?",
    answer:
      "Global Students is designed to support appearance preferences such as light mode, dark mode, and available accent or eye-protection settings. You can manage supported appearance options through your theme settings.",
  },
  {
    category: "settings",
    question: "Will my preferences be saved?",
    answer:
      "Supported account and application preferences may be saved so that your selected settings can be restored when you return. The availability of synchronization may depend on the setting and platform.",
  },

  // TECHNICAL
  {
    category: "technical",
    question: "Why is Global Students not loading properly?",
    answer:
      "Check your internet connection and refresh the page. Make sure your browser is updated and try clearing cached site data if the problem continues. You can also try another supported browser or device. If the issue persists, contact support with a description of the problem.",
  },
  {
    category: "technical",
    question: "Is Global Students available on mobile devices?",
    answer:
      "Global Students is designed with mobile users in mind. Web features should adapt to different screen sizes, and dedicated mobile application availability may depend on the current product release and supported platforms.",
  },
  {
    category: "technical",
    question: "What information should I provide when reporting a technical issue?",
    answer:
      "Describe what you were trying to do, what happened, and when the issue occurred. Include the device type, operating system, browser or application version, and any visible error message. Screenshots can help explain the problem, but make sure they do not expose passwords, payment details, or other sensitive information.",
  },
];

const HelpCenterPage = () => {
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqs.filter((item) => {
      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const getCategoryName = (id: string) =>
    categories.find((item) => item.id === id)?.title ?? "General";

  const handleCategorySelect = (id: string) => {
    setActiveCategory(id);
    setActiveFaq(null);
  };

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600">
            <CircleHelp size={15} />
            Student Support
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Help Center
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Everything you need to know about Global Students. Find
            answers, explore features, and learn how to make the most
            of your student experience.
          </p>
        </header>

        {/* Search */}
        <div className="mt-7 flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all duration-200 focus-within:border-sky-400 focus-within:shadow-[0_0_0_3px_rgba(14,165,233,0.08)]">
          <Search size={19} className="shrink-0 text-sky-500" />

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveFaq(null);
            }}
            placeholder="Search questions, features, or topics..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={17} />
            </button>
          )}
        </div>

        {/* Categories */}
        <section className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Browse by topic
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select a topic to find relevant answers.
              </p>
            </div>

            <span className="text-xs text-slate-400">
              {categories.length} support topics
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((item) => {
              const Icon = item.icon;
              const selected = activeCategory === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    handleCategorySelect(
                      selected ? "all" : item.id
                    )
                  }
                  aria-pressed={selected}
                  className={`group flex items-start gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
                    selected
                      ? "border-sky-300 bg-sky-50"
                      : "border-slate-100 bg-white hover:border-sky-200 hover:bg-sky-50/40"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      selected
                        ? "bg-sky-100 text-sky-700"
                        : "bg-sky-50 text-sky-600 group-hover:bg-sky-100"
                    }`}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {activeCategory !== "all" && (
            <button
              type="button"
              onClick={() => handleCategorySelect("all")}
              className="mt-4 text-xs font-semibold text-sky-600 transition hover:text-sky-700"
            >
              Show all topics
            </button>
          )}
        </section>

        {/* FAQ */}
        <section className="mt-12">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Frequently asked questions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Find detailed answers to common student questions.
              </p>
            </div>

            <span className="text-xs text-slate-400">
              {filteredFaqs.length} questions found
            </span>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-100">
            {filteredFaqs.map((item) => {
              const isOpen = activeFaq === item.question;

              return (
                <div
                  key={item.question}
                  className="border-b border-slate-100 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveFaq(
                        isOpen ? null : item.question
                      )
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left transition-colors duration-200 hover:bg-sky-50/40 sm:px-6"
                  >
                    <div className="min-w-0">
                      <span className="mb-1.5 block text-[11px] font-medium text-sky-600">
                        {getCategoryName(item.category)}
                      </span>

                      <span
                        className={`text-sm font-semibold ${
                          isOpen ? "text-sky-700" : "text-slate-700"
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-sky-600" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6">
                      <div className="border-l-2 border-sky-200 pl-4">
                        <p className="text-sm leading-7 text-slate-500">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="px-5 py-14 text-center">
                <Search
                  size={25}
                  className="mx-auto text-slate-300"
                />

                <h3 className="mt-4 text-sm font-semibold text-slate-700">
                  No matching questions found
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  Try different keywords or select another topic.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("all");
                  }}
                  className="mt-4 text-xs font-semibold text-sky-600 hover:text-sky-700"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Contact Support */}
        <section className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl border border-sky-100 bg-sky-50/50 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-sky-600">
              <MessageCircle size={21} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Didn't find what you were looking for?
              </h3>

              <p className="mt-1 max-w-md text-xs leading-6 text-slate-500">
                Our support team can help you with account questions,
                technical issues, and other concerns.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white transition-all duration-200 hover:bg-sky-700 hover:shadow-md hover:shadow-sky-200 active:scale-[0.98]"
          >
            Contact Support
            <MessageCircle size={16} />
          </a>
        </section>

        {/* Bottom Links */}
        <footer className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-slate-100 pt-6 text-xs text-slate-400">
          <a href="/privacy" className="transition hover:text-sky-600">
            Privacy Policy
          </a>

          <a href="/terms" className="transition hover:text-sky-600">
            Terms of Service
          </a>

          <a href="/contact" className="transition hover:text-sky-600">
            Contact Us
          </a>
        </footer>
      </div>
    </main>
  );
};

export default HelpCenterPage;
