
"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CreditCard,
  FileText,
  LockKeyhole,
  Scale,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import Link from "next/link";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    icon: FileText,
    content: [
      "Welcome to Global Students. These Terms & Conditions govern your access to and use of the Global Students website, applications, products, and services.",
      "By creating an account, accessing, or using our platform, you agree to these Terms. If you do not agree, you must stop using the platform.",
      "If you use Global Students on behalf of an educational institution or organization, you confirm that you have the authority to accept these Terms on its behalf.",
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility and User Accounts",
    icon: UserCheck,
    content: [
      "Global Students is designed for students, self-learners, educators, mentors, and other members of the learning community.",
      "You must provide accurate and up-to-date information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for activities performed through your account.",
      "You must notify us if you believe your account has been accessed without your permission.",
      "You may not create an account using false information, impersonate another person, or use another person's account without authorization.",
    ],
  },
  {
    id: "services",
    title: "3. Platform Services",
    icon: BookOpen,
    content: [
      "Global Students provides digital tools and resources designed to support learning, productivity, personal development, and educational opportunities.",
      "Depending on availability, platform features may include study planning, focus timers, habit tracking, screen-time insights, AI-powered learning assistance, educational resources, and opportunity discovery.",
      "We may introduce, modify, suspend, or discontinue features to improve the platform, maintain security, or address operational requirements.",
      "Some features may be available only to eligible users or under specific subscription plans.",
    ],
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable Use",
    icon: ShieldCheck,
    content: [
      "You agree to use Global Students responsibly, lawfully, and in a way that respects other users.",
      "You must not:",
      "• Use the platform for unlawful, fraudulent, or harmful activities.",
      "• Harass, threaten, abuse, or discriminate against other users.",
      "• Upload malicious software, viruses, or harmful content.",
      "• Attempt to access accounts, systems, or data without authorization.",
      "• Reverse engineer, disrupt, overload, or interfere with platform operations.",
      "• Copy, scrape, redistribute, or commercially exploit platform content without permission.",
      "• Misrepresent your identity, qualifications, academic achievements, or submitted information.",
      "We reserve the right to investigate suspected violations and take appropriate action.",
    ],
  },
  {
    id: "content",
    title: "5. User Content and Responsibilities",
    icon: FileText,
    content: [
      "You retain ownership of the content you create or upload to Global Students, subject to any rights belonging to other parties.",
      "By submitting content, you grant Global Students permission to host, store, process, and display that content as necessary to operate and provide the services you use.",
      "You are responsible for ensuring that your uploaded content does not violate copyright, privacy, intellectual property, or other applicable rights.",
      "You must not upload content that is illegal, abusive, misleading, harmful, or unauthorized.",
      "We may remove content that violates these Terms or creates a risk to users or the platform.",
    ],
  },
  {
    id: "ai",
    title: "6. AI-Powered Features",
    icon: BookOpen,
    content: [
      "Global Students may provide AI-powered tools for learning assistance, study planning, summarization, quizzes, research support, and other educational purposes.",
      "AI-generated responses may contain inaccurate, incomplete, outdated, or misleading information. You should independently verify important information before relying on it.",
      "AI features are intended to support learning, not replace teachers, professional advice, academic judgment, or your own critical thinking.",
      "You are responsible for reviewing AI-generated content before using or submitting it.",
      "Do not upload confidential, sensitive, or third-party information unless you have the necessary permission and the feature's privacy terms allow it.",
      "AI feature availability and limits may depend on service providers, technical capacity, and your subscription plan.",
    ],
  },
  {
    id: "payments",
    title: "7. Subscriptions and Payments",
    icon: CreditCard,
    content: [
      "Global Students may offer free and paid subscription plans with different features, usage limits, and benefits.",
      "Subscription prices, billing periods, included features, and applicable taxes will be presented before purchase.",
      "Paid subscriptions may renew automatically where recurring billing is enabled and disclosed during checkout.",
      "You are responsible for managing your subscription and reviewing renewal information before making a purchase.",
      "Refund eligibility, cancellation procedures, and payment disputes will be handled according to the applicable purchase terms and local laws.",
      "We may change subscription prices or plan features. Where required, we will provide notice before changes take effect.",
      "Payments may be processed by third-party payment providers. Their terms and privacy policies may also apply.",
    ],
  },
  {
    id: "intellectual-property",
    title: "8. Intellectual Property",
    icon: LockKeyhole,
    content: [
      "Global Students and its original platform materials, including branding, logos, design, software, text, and graphics, are owned by or licensed to Global Students and are protected by applicable intellectual property laws.",
      "You may use the platform for personal, educational, and other permitted purposes under these Terms.",
      "You may not copy, modify, distribute, sell, or commercially exploit our platform materials without prior written permission.",
      "Third-party trademarks, content, and resources remain the property of their respective owners.",
    ],
  },
  {
    id: "third-party",
    title: "9. Third-Party Services and Links",
    icon: ArrowUpRight,
    content: [
      "Global Students may integrate with or link to third-party services, websites, educational resources, authentication providers, and payment platforms.",
      "We do not control all third-party services and are not responsible for their content, availability, policies, or practices.",
      "Your use of third-party services may be governed by separate terms and privacy policies. You should review those terms before using them.",
    ],
  },
  {
    id: "privacy",
    title: "10. Privacy and Data Protection",
    icon: LockKeyhole,
    content: [
      "Your privacy matters to us. Our collection, use, storage, and handling of personal information are explained in our Privacy Policy.",
      "By using Global Students, you acknowledge that certain information is required to operate your account and provide requested services.",
      "Please review our Privacy Policy to understand your choices and responsibilities regarding personal information.",
    ],
  },
  {
    id: "availability",
    title: "11. Service Availability and Changes",
    icon: ShieldCheck,
    content: [
      "We aim to keep Global Students available and reliable, but uninterrupted access cannot be guaranteed.",
      "The platform may occasionally be unavailable because of maintenance, technical issues, security incidents, infrastructure limitations, or circumstances beyond our control.",
      "We may update, improve, restrict, or discontinue any part of the platform when reasonably necessary.",
      "We are not responsible for losses caused by temporary service interruptions to the extent permitted by applicable law.",
    ],
  },
  {
    id: "termination",
    title: "12. Account Suspension and Termination",
    icon: UserCheck,
    content: [
      "You may stop using Global Students and request account deletion through the available account settings or support channels.",
      "We may suspend, restrict, or terminate access if you violate these Terms, create a security risk, engage in unlawful activity, or misuse the platform.",
      "Where appropriate and legally permitted, we may provide notice or an opportunity to resolve the issue before taking action.",
      "Some provisions of these Terms, including intellectual property, disclaimers, and limitations of liability, may continue to apply after account termination.",
    ],
  },
  {
    id: "disclaimer",
    title: "13. Disclaimers and Limitation of Liability",
    icon: Scale,
    content: [
      "Global Students is provided on an 'as available' basis, subject to applicable law.",
      "We aim to provide useful and reliable educational tools, but we do not guarantee that the platform will always be error-free, uninterrupted, or suitable for every individual purpose.",
      "We are not responsible for academic results, employment outcomes, decisions made using platform information, or the accuracy of third-party resources.",
      "To the maximum extent permitted by applicable law, Global Students will not be liable for indirect, incidental, special, or consequential losses arising from your use of the platform.",
      "Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited.",
    ],
  },
  {
    id: "changes",
    title: "14. Changes to These Terms",
    icon: FileText,
    content: [
      "We may revise these Terms from time to time to reflect changes in our services, business practices, legal requirements, or security needs.",
      "Updated Terms will be published on this page with a revised effective date.",
      "Where required, we will notify users of significant changes through appropriate communication channels.",
      "Your continued use of Global Students after updated Terms become effective means you accept the revised Terms, to the extent permitted by applicable law.",
    ],
  },
  {
    id: "law",
    title: "15. Governing Law",
    icon: Scale,
    content: [
      "These Terms are subject to applicable laws and regulations.",
      "Any disputes arising from your use of Global Students will be handled by the competent courts or authorities with jurisdiction, subject to mandatory consumer protection and other applicable legal rights.",
    ],
  },
  {
    id: "contact",
    title: "16. Contact Information",
    icon: ArrowUpRight,
    content: [
      "If you have questions, concerns, or requests regarding these Terms, please contact the Global Students support team through our Contact page.",
      "We will make reasonable efforts to review and respond to your inquiry.",
    ],
  },
];

const TermsPage = () => {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Header */}
      <header className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Global <span className="text-sky-600">Students</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-sky-600"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Page Introduction */}
      <section className="border-b border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700">
              <Scale size={14} />
              LEGAL INFORMATION
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Terms & Conditions
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Please read these Terms carefully before using Global Students.
              They explain your rights, responsibilities, and the conditions
              that apply when accessing our platform and services.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 sm:text-sm">
              <span>Effective date: December 3, 2026</span>
              <span>Last updated: December 3, 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:py-16">
        {/* Table of Contents */}
        <aside className="h-fit lg:sticky lg:top-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 text-sm font-bold text-slate-900">
              On this page
            </h2>

            <nav className="space-y-1">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block rounded-lg px-3 py-2 text-xs leading-5 text-slate-600 transition hover:bg-sky-50 hover:text-sky-700"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-5 rounded-xl border border-sky-100 bg-sky-50/70 p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              Need clarification?
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate-600">
              Our support team can help you understand these terms.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-800"
            >
              Contact Support
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </aside>

        {/* Terms Sections */}
        <div className="min-w-0">
          <div className="mb-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-bold text-slate-900">
              Important Notice
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              These Terms establish the rules for using Global Students. By
              accessing the platform, you agree to follow them. Please pay
              particular attention to the sections about AI-generated content,
              subscriptions, acceptable use, and account responsibilities.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-8 border-b border-slate-100 pb-9 last:border-0"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                      <Icon size={19} />
                    </div>

                    <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3 pl-0 text-sm leading-7 text-slate-600 sm:pl-13">
                    {section.content.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Bottom Notice */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-base font-bold text-slate-900">
              Thank you for being part of Global Students.
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              We are committed to building a responsible, supportive, and
              accessible learning environment for students around the world.
            </p>
            <Link
              href="/privacy"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
            >
              Read our Privacy Policy
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} Global Students. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link href="/help" className="transition hover:text-sky-600">
              Help Center
            </Link>
            <Link href="/privacy" className="transition hover:text-sky-600">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-sky-600">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default TermsPage;
