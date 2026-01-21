"use client";

import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    businessEmail: "",
    phone: "",
    country: "Pakistan",
    message: "",
  });

  const countries = [
    { name: "Pakistan", code: "+92" },
    { name: "India", code: "+91" },
    { name: "United States", code: "+1" },
    { name: "United Kingdom", code: "+44" },
    { name: "Canada", code: "+1" },
    { name: "Australia", code: "+61" },
    { name: "UAE", code: "+971" },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
        setFormData({
          name: "",
          businessEmail: "",
          phone: "",
          country: "Pakistan",
          message: "",
        });
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <section
        className="relative px-6 py-32 flex justify-center items-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(2,6,23,0.9), rgba(2,6,23,0.95)), url('/images/contact-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-5xl w-full relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Contact <span className="text-cyan-400">Us</span>
            </h1>
            <p className="text-gray-300 mt-2">
              Have a project idea? Let’s automate it with AI.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/20 text-white outline-none focus:border-cyan-400"
              />

              <input
                name="businessEmail"
                type="email"
                placeholder="Business Email"
                value={formData.businessEmail}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/20 text-white outline-none focus:border-cyan-400"
              />

              <div className="flex rounded-xl overflow-hidden border border-white/20 bg-black/60 md:col-span-1">
                <select
                  value={formData.country}
                  onChange={(e) =>
                    setFormData({ ...formData, country: e.target.value })
                  }
                  className="px-4 bg-black/80 text-white outline-none border-r border-white/20"
                >
                  {countries.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} {c.code}
                    </option>
                  ))}
                </select>

                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="flex-1 px-4 py-3 bg-transparent text-white outline-none"
                />
              </div>

              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                required
                className="md:col-span-2 px-4 py-3 rounded-xl bg-black/60 border border-white/20 text-white outline-none focus:border-cyan-400 resize-none"
              />
            </div>

            <div className="flex flex-col items-center mt-6">
              <button
                disabled={loading}
                type="submit"
                className="px-10 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {success && (
                <p className="text-green-400 text-sm mt-3">
                  Message sent successfully!
                </p>
              )}

              {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
            </div>
          </form>
        </div>
      </section>
    </PageWrapper>
  );
}
