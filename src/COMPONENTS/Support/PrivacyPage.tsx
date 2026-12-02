"use client";

import {
  ShieldCheck,
  LockKeyhole,
  Database,
  UserRound,
  Cookie,
  Share2,
  Globe,
  Bell,
  Trash2,
  Mail,
  ChevronRight,
} from "lucide-react";

const PrivacyPage = () => {
  const sections = [
    {
      id: "information",
      icon: UserRound,
      title: "1. Information We Collect",
      content: [
        {
          heading: "Personal Information",
          text: "When you create a Global Students account, we may collect information such as your name, email address, country, profile details, and other information you voluntarily provide.",
        },
        {
          heading: "Account Information",
          text: "If you register or sign in using Google, Facebook, Microsoft, or Apple, we may receive basic profile information authorized by you and provided by the authentication service.",
        },
        {
          heading: "Learning Information",
          text: "We may collect your study plans, learning goals, tasks, habits, focus sessions, saved resources, and progress information to provide and improve learning features.",
        },
        {
          heading: "Technical Information",
          text: "We may collect technical information such as browser type, device information, IP address, operating system, and usage data for security, troubleshooting, and service improvement.",
        },
      ],
    },
    {
      id: "usage",
      icon: Database,
      title: "2. How We Use Your Information",
      content: [
        {
          heading: "Providing Our Services",
          text: "We use your information to create and manage your account, provide learning tools, organize study activities, and deliver the features available on Global Students.",
        },
        {
          heading: "Personalization",
          text: "Your preferences and learning activities may help us personalize your experience, recommend relevant resources, and improve your learning journey.",
        },
        {
          heading: "Communication",
          text: "We may use your email address to send account-related messages, important service updates, security alerts, and notifications you have requested.",
        },
        {
          heading: "Security and Improvement",
          text: "We use relevant technical and usage information to detect suspicious activities, prevent abuse, maintain platform security, and improve performance.",
        },
      ],
    },
    {
      id: "ai",
      icon: Globe,
      title: "3. AI Features and Learning Data",
      content: [
        {
          heading: "AI-Powered Features",
          text: "Global Students may offer AI-powered tools such as study planning, learning assistance, document analysis, summarization, and educational recommendations.",
        },
        {
          heading: "Information Used by AI",
          text: "Information you submit to AI features, such as questions, learning goals, prompts, and uploaded documents, may be processed to generate responses and provide requested services.",
        },
        {
          heading: "Third-Party AI Providers",
          text: "Depending on the AI feature, information may be processed by external AI service providers. We will identify applicable providers and explain relevant data handling practices before using them.",
        },
        {
          heading: "Your Control",
          text: "Avoid submitting passwords, payment credentials, or other highly sensitive information to AI tools. AI-generated information may be inaccurate and should be reviewed before relying on it.",
        },
      ],
    },
    {
      id: "sharing",
      icon: Share2,
      title: "4. How We Share Your Information",
      content: [
        {
          heading: "Service Providers",
          text: "We may share necessary information with trusted service providers that help us operate the platform, including hosting, authentication, database, email, payment, and AI infrastructure providers.",
        },
        {
          heading: "Legal Requirements",
          text: "We may disclose information when required by applicable law, valid legal processes, or necessary to protect the rights, safety, and security of users and the platform.",
        },
        {
          heading: "With Your Permission",
          text: "We may share your information for other purposes when you have provided appropriate consent or explicitly requested the sharing.",
        },
        {
          heading: "No Sale of Personal Information",
          text: "We do not sell your personal information to third parties. Any future advertising or analytics services must follow our applicable privacy commitments and legal requirements.",
        },
      ],
    },
    {
      id: "security",
      icon: LockKeyhole,
      title: "5. Data Security",
      content: [
        {
          heading: "Protection Measures",
          text: "We aim to protect personal information through appropriate technical and organizational security measures, including access controls, secure authentication, and protected data transmission.",
        },
        {
          heading: "Account Security",
          text: "You are responsible for keeping your login credentials confidential and maintaining the security of your account.",
        },
        {
          heading: "Security Limitations",
          text: "Although we work to protect your information, no online service or electronic storage system can guarantee absolute security.",
        },
        {
          heading: "Security Incidents",
          text: "If a personal data breach occurs, we will take appropriate steps to investigate, mitigate the incident, and provide notifications when required by applicable law.",
        },
      ],
    },
    {
      id: "cookies",
      icon: Cookie,
      title: "6. Cookies and Similar Technologies",
      content: [
        {
          heading: "Essential Cookies",
          text: "We may use essential cookies or similar technologies to support authentication, account sessions, security, and core platform functionality.",
        },
        {
          heading: "Preferences",
          text: "We may use storage technologies to remember preferences such as language, theme, and other settings.",
        },
        {
          heading: "Analytics",
          text: "If analytics technologies are used, they may help us understand platform usage, identify problems, and improve the student experience. Where required, we will obtain your consent.",
        },
        {
          heading: "Managing Cookies",
          text: "You can manage cookies through your browser settings. Disabling certain cookies may affect some platform features.",
        },
      ],
    },
    {
      id: "rights",
      icon: UserRound,
      title: "7. Your Privacy Rights",
      content: [
        {
          heading: "Access and Update",
          text: "You may request access to your personal information and update inaccurate or incomplete account details through available account settings or by contacting us.",
        },
        {
          heading: "Data Deletion",
          text: "You may request deletion of your account and associated personal information, subject to applicable legal obligations and legitimate retention requirements.",
        },
        {
          heading: "Consent and Preferences",
          text: "Where processing is based on consent, you may withdraw your consent. You may also manage optional communication and notification preferences.",
        },
        {
          heading: "Data Portability and Other Rights",
          text: "Depending on your location and applicable privacy laws, you may have additional rights, including data portability, restriction of processing, and objection to certain processing activities.",
        },
      ],
    },
    {
      id: "retention",
      icon: Database,
      title: "8. Data Retention",
      content: [
        {
          heading: "Account Data",
          text: "We retain personal information for as long as necessary to provide our services, maintain your account, fulfill legitimate business purposes, and comply with legal requirements.",
        },
        {
          heading: "Deleted Accounts",
          text: "When an account deletion request is completed, we will delete or anonymize personal information where appropriate, except for information we are legally required or permitted to retain.",
        },
        {
          heading: "Backups",
          text: "Some information may remain temporarily in secure backups before being removed according to our backup retention procedures.",
        },
      ],
    },
    {
      id: "children",
      icon: ShieldCheck,
      title: "9. Children's Privacy",
      content: [
        {
          heading: "Age Requirements",
          text: "Global Students is intended for students and learners. Users must meet the minimum age requirements applicable to their location and our service terms.",
        },
        {
          heading: "Children's Information",
          text: "We do not knowingly collect personal information from children where doing so would violate applicable laws. If we discover that we have collected such information without the required authorization, we will take appropriate steps to address it.",
        },
        {
          heading: "Parents and Guardians",
          text: "Parents or legal guardians may contact us if they believe a child has provided personal information inappropriately.",
        },
      ],
    },
    {
      id: "international",
      icon: Globe,
      title: "10. International Data Transfers",
      content: [
        {
          heading: "Global Services",
          text: "Global Students serves users in different countries. Depending on our infrastructure and service providers, your information may be processed or stored in countries other than your own.",
        },
        {
          heading: "Data Protection",
          text: "Where required, we will use appropriate safeguards for international transfers of personal information in accordance with applicable privacy laws.",
        },
      ],
    },
    {
      id: "changes",
      icon: Bell,
      title: "11. Changes to This Privacy Policy",
      content: [
        {
          heading: "Policy Updates",
          text: "We may update this Privacy Policy as our platform, features, technology, or legal requirements change.",
        },
        {
          heading: "Notifications",
          text: "When important changes are made, we will take reasonable steps to notify users through the platform, email, or other appropriate communication channels.",
        },
        {
          heading: "Effective Date",
          text: "The latest version of this policy will be published on this page with its updated effective date.",
        },
      ],
    },
    {
      id: "contact",
      icon: Mail,
      title: "12. Contact Us",
      content: [
        {
          heading: "Privacy Questions",
          text: "If you have questions, concerns, or requests regarding this Privacy Policy or the way your personal information is handled, please contact our privacy support team.",
        },
        {
          heading: "Contact Information",
          text: "Email: privacy@globalstudents.com",
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="border-b border-slate-100 pb-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <ShieldCheck size={22} />
          </div>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Privacy Policy
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
            Your privacy matters to us. This Privacy Policy explains how Global
            Students collects, uses, stores, protects, and manages your personal
            information when you use our platform.
          </p>

          <p className="mt-4 text-xs text-slate-400">
            Effective Date: To be announced
          </p>
        </div>

        {/* Introduction */}
        <section className="mt-8 rounded-xl border border-sky-100 bg-sky-50/50 p-5">
          <h2 className="text-sm font-semibold text-slate-900">
            Our Privacy Commitment
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Global Students is built to support students and learners around the
            world. We believe that personal information deserves respect,
            transparency, and protection. We aim to collect only the information
            needed to provide our services and give you meaningful control over
            your data.
          </p>
        </section>

        {/* Table of Contents */}
        <section className="mt-9">
          <h2 className="text-lg font-semibold text-slate-900">On this page</h2>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-4 py-3 transition-all duration-200 hover:border-sky-200 hover:bg-sky-50/50"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={17} className="shrink-0 text-sky-600" />
                    <span className="text-sm font-medium text-slate-600 transition-colors group-hover:text-sky-700">
                      {section.title}
                    </span>
                  </div>

                  <ChevronRight
                    size={16}
                    className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-sky-600"
                  />
                </a>
              );
            })}
          </div>
        </section>

        {/* Policy Sections */}
        <div className="mt-10 space-y-10">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-slate-100 pb-9 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                    <Icon size={19} />
                  </div>

                  <h2 className="text-lg font-semibold text-slate-900">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-5 space-y-5 pl-1 sm:pl-13">
                  {section.content.map((item) => (
                    <div key={item.heading}>
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.heading}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-8 rounded-xl border border-sky-100 bg-sky-50/50 p-5">
          <div className="flex items-start gap-3">
            <LockKeyhole size={20} className="mt-0.5 shrink-0 text-sky-600" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Your privacy, your trust.
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                We are committed to building a platform where students can
                learn, grow, and connect while having transparency and control
                over their personal information.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            Have questions about your privacy?
          </p>

          <a
            href="/contact"
            className="mt-3 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white transition-all duration-200 hover:bg-sky-700 hover:shadow-md hover:shadow-sky-200 active:scale-95"
          >
            Contact Us
            <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPage;
