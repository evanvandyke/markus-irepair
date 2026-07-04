"use client";

import { useState, type FormEvent } from "react";

// ⚠️ PLACEHOLDER CONTACT INFO — replace all values below with the shop's real
// details before launch.
const SHOP = {
  email: "hello@markusirepair.com", // PLACEHOLDER — replace before launch
  phone: "(555) 123-4567", // PLACEHOLDER — replace before launch
  address: "123 Main Street, Yourtown, USA", // PLACEHOLDER — replace before launch
  hours: "Mon–Sat 9am–6pm", // PLACEHOLDER — replace before launch
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    device: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = `Repair inquiry from ${form.name || "website visitor"}`;
    const body = [
      `Name: ${form.name}`,
      `Email or phone: ${form.contact}`,
      `Device: ${form.device}`,
      "",
      "Message:",
      form.message,
    ].join("\n");
    // No backend — open the visitor's email client with everything prefilled.
    const mailto = `mailto:${SHOP.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200";

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Have a question or ready to book a repair? Send us a message and
            we&apos;ll get right back to you.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="contact"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email or phone
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="text"
                  required
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="How can we reach you?"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="device"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Device
                </label>
                <input
                  id="device"
                  name="device"
                  type="text"
                  value={form.device}
                  onChange={handleChange}
                  placeholder="e.g. iPhone 14 Pro"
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
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what's going on with your device…"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="mt-1 w-full rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-blue-700"
              >
                Send Message
              </button>
              <p className="text-center text-xs text-slate-500">
                This opens your email app with the details filled in.
              </p>
            </div>
          </form>

          {/* Shop info */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-semibold text-slate-900">
                Visit or call us
              </h3>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="font-medium text-slate-500">Phone</dt>
                  {/* PLACEHOLDER — replace phone number before launch */}
                  <dd className="mt-1">
                    <a
                      href={`tel:${SHOP.phone.replace(/[^\d]/g, "")}`}
                      className="text-blue-600 hover:underline"
                    >
                      {SHOP.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Email</dt>
                  {/* PLACEHOLDER — replace email before launch */}
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SHOP.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {SHOP.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Address</dt>
                  {/* PLACEHOLDER — replace address before launch */}
                  <dd className="mt-1 text-slate-700">{SHOP.address}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Hours</dt>
                  {/* PLACEHOLDER — replace hours before launch */}
                  <dd className="mt-1 text-slate-700">{SHOP.hours}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
