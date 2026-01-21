"use client";
import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setError(data.error || "Failed to submit");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <section
        className="relative px-6 py-32 flex justify-center items-center"
        style={{
          backgroundImage: "url('/picture/contact.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-3xl w-full text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Contact <span className="text-cyan-400">Us</span>
          </h1>
          <p className="text-gray-200 mb-10">
            Have a project idea? Get in touch and let's automate it with AI!
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 bg-black/50 p-6 md:p-8 rounded-2xl border border-white/10 shadow-md"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="p-4 rounded-xl bg-black/60 text-white border border-white/20 focus:outline-none"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="p-4 rounded-xl bg-black/60 text-white border border-white/20 focus:outline-none"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="p-4 rounded-xl bg-black/60 text-white border border-white/20 focus:outline-none"
              rows={5}
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Feedback Messages */}
          {success && (
            <p className="mt-4 text-green-400 font-semibold">
              Message sent successfully!
            </p>
          )}
          {error && (
            <p className="mt-4 text-red-400 font-semibold">Error: {error}</p>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
