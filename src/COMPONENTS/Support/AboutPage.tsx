import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Focus,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Target,
  Users,
} from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Users,
    title: "Student First",
    description:
      "Every decision starts with understanding students and their real learning needs.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Growth",
    description:
      "We believe meaningful progress comes from curiosity, consistency, and lifelong learning.",
  },
  {
    icon: Globe2,
    title: "Global Accessibility",
    description:
      "We want useful learning opportunities and resources to be accessible to students everywhere.",
  },
  {
    icon: HeartHandshake,
    title: "Responsible Innovation",
    description:
      "We use technology thoughtfully to make education and personal development more effective.",
  },
];

const problems = [
  {
    icon: Focus,
    title: "Digital Distractions",
    description:
      "Social media, endless scrolling, and digital distractions can make it difficult to stay focused.",
  },
  {
    icon: BookOpen,
    title: "Scattered Learning Resources",
    description:
      "Students often use multiple platforms to organize study materials, track progress, and find useful resources.",
  },
  {
    icon: Target,
    title: "Lack of Consistency",
    description:
      "Without clear plans and routines, staying motivated and building productive habits can be challenging.",
  },
  {
    icon: Compass,
    title: "Limited Opportunities",
    description:
      "Finding relevant scholarships, internships, competitions, and learning opportunities can take significant time.",
  },
];

const features = [
  {
    icon: Brain,
    title: "AI-Powered Learning",
    description:
      "Get learning assistance, study recommendations, summaries, and tools that support your learning journey.",
  },
  {
    icon: BookOpen,
    title: "Smart Study Planning",
    description:
      "Organize subjects, books, chapters, and learning tasks into a structured study plan.",
  },
  {
    icon: Focus,
    title: "Focus & Productivity",
    description:
      "Build better routines through focus sessions, screen-time awareness, and habit tracking.",
  },
  {
    icon: GraduationCap,
    title: "Learning Opportunities",
    description:
      "Explore educational resources, scholarships, internships, and opportunities for personal growth.",
  },
];

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Header */}
      <header className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-slate-950"
          >
            Global <span className="text-sky-600">Students</span>
          </Link>

          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition hover:text-sky-600"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-700">
              <Globe2 size={15} />
              BUILT FOR STUDENTS, EVERYWHERE
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your journey to
              <span className="block text-sky-600">
                becoming better starts here.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
              Global Students is being built to bring learning, productivity,
              personal growth, and educational opportunities together in one
              connected platform. Our goal is to help students spend less time
              managing different tools and more time building their future.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                Explore Global Students
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              More than a learning platform.
              <span className="block text-sky-600">A place to grow.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">
              Today's students have access to more information and digital tools
              than ever before. Yet managing studies, staying focused,
              developing good habits, and discovering opportunities can still
              feel overwhelming.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
              Global Students aims to make that journey simpler. We are bringing
              essential student-focused tools into one platform so learners can
              organize their goals, manage their time, improve their
              productivity, and discover new possibilities.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex min-h-48 flex-col justify-between rounded-2xl border border-sky-100 bg-sky-50/70 p-6">
              <BookOpen className="text-sky-700" size={28} />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Learn Better
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Organize your learning journey.
                </p>
              </div>
            </div>

            <div className="mt-8 flex min-h-48 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Focus className="text-slate-700" size={28} />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Stay Focused
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Build consistent daily habits.
                </p>
              </div>
            </div>

            <div className="flex min-h-48 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Target className="text-slate-700" size={28} />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Reach Goals
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Turn plans into meaningful progress.
                </p>
              </div>
            </div>

            <div className="mt-8 flex min-h-48 flex-col justify-between rounded-2xl border border-sky-100 bg-sky-50/70 p-6">
              <Globe2 className="text-sky-700" size={28} />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Explore More
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Discover opportunities worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="border-y border-slate-100 bg-slate-50/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <Target size={24} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-sky-700">
              Our Mission
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-950">
              Make student life more organized, productive, and accessible.
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600">
              Our mission is to empower students with practical digital tools,
              helpful learning resources, and meaningful opportunities that
              support their academic and personal development.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <Globe2 size={24} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-sky-700">
              Our Vision
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-950">
              One connected platform for every student's journey.
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600">
              We envision a world where students can manage their learning,
              improve their productivity, connect with resources, and explore
              opportunities through one accessible and supportive platform.
            </p>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            Why We Are Building This
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Understanding the challenges students face.
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            Students need more than access to information. They need practical
            ways to stay focused, organized, consistent, and prepared for the
            future.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <div
                key={problem.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-sky-200"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                  <Icon size={21} />
                </div>

                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {problem.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Platform */}
      <section className="border-y border-slate-100 bg-slate-50/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
              What We Are Building
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Everything students need, in one place.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Global Students brings together different parts of the student
              experience to make everyday learning and personal development
              easier to manage.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            What Guides Us
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            The values behind Global Students.
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            We want to build more than a collection of features. We want to
            create a platform that puts students and their growth first.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 p-6"
              >
                <Icon size={23} className="text-sky-700" />

                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-24">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <GraduationCap size={29} />
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Your future deserves a better starting point.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
            Whether you are studying for an exam, developing new skills,
            building productive habits, or searching for opportunities, we want
            to help you move forward.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Start Your Journey
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} Global Students. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link href="/help" className="hover:text-sky-600">
              Help Center
            </Link>
            <Link href="/terms" className="hover:text-sky-600">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="hover:text-sky-600">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-sky-600">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default AboutPage;
