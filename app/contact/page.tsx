"use client";
import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! We will contact you soon.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <PageWrapper>
      <section className="px-6 py-32 max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-8">
          Contact <span className="text-cyan-400">Us</span>
        </h1>
        <p className="text-gray-400 mb-12">
          Have a project idea? Get in touch and let's automate it with AI!
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 bg-white/5 p-8 rounded-3xl border border-white/10"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-4 rounded-xl bg-black/50 text-white border border-white/10 focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-4 rounded-xl bg-black/50 text-white border border-white/10 focus:outline-none"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="p-4 rounded-xl bg-black/50 text-white border border-white/10 focus:outline-none"
            rows={5}
            required
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </PageWrapper>
  );
}
