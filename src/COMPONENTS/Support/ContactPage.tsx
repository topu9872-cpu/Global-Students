
"use client";

import { useState } from "react";
import {
  Mail,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const ContactPage=()=> {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const inputClass =
    "h-11 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100/70";

  return (
    <main className="min-h-screen bg-white px-5 py-12 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Contact Us
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Have a question or need help? We'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">

          {/* Contact Information */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Get in touch
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-500">
              Whether you have questions, feedback, or need assistance with
              Global Students, our team is here to help.
            </p>

            <div className="mt-7 space-y-4">

              <div className="flex items-start gap-4 rounded-xl border border-slate-100 p-4 transition-colors hover:border-sky-200 hover:bg-sky-50/40">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Email Support</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    For general questions and assistance.
                  </p>
                  <a
                    href="mailto:support@globalstudents.com"
                    className="mt-2 inline-block text-sm font-medium text-sky-600 hover:text-sky-700"
                  >
                    support@globalstudents.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-slate-100 p-4 transition-colors hover:border-sky-200 hover:bg-sky-50/40">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Feedback & Suggestions</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Share your ideas to help us improve the student experience.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-7 rounded-xl bg-sky-50/70 p-5">
              <h3 className="text-sm font-semibold text-slate-800">
                We're here for students
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Your questions, feedback, and ideas help us build a better
                platform for students around the world.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_25px_rgba(15,23,42,0.04)] sm:p-7">
            <div className="mb-7">
              <h2 className="text-lg font-semibold text-slate-900">
                Send us a message
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Fill out the form and tell us how we can help.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Connect your API later.
              }}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100/70"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-lg hover:shadow-sky-200 active:translate-y-0 active:scale-[0.99]"
              >
                Send Message
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
export default ContactPage