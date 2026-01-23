"use client";

import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    businessemail: "",
    company: "",
    jobtitle: "",
    phone: "",
    country: "Pakistan (+92)",
    projecttype: "",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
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

      if (res.ok && data.success === true) {
        setSuccess(true);
        setFormData({
          firstname: "",
          lastname: "",
          businessemail: "",
          company: "",
          jobtitle: "",
          phone: "",
          country: "Pakistan (+92)",
          projecttype: "",
          budget: "",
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
        className="relative min-h-screen flex items-center justify-center px-6 py-28"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(2,6,23,0.9), rgba(2,6,23,0.95)), url('/picture/contact.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-5xl w-full relative z-10">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Contact <span className="text-cyan-400">Us</span>
            </h1>
            <p className="text-gray-300 mt-2">
              Tell us about your project and business needs
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="firstname"
                placeholder="First Name"
                value={formData.firstname}
                onChange={handleChange}
                required
                className="input"
              />
              <input
                name="lastname"
                placeholder="Last Name"
                value={formData.lastname}
                onChange={handleChange}
                required
                className="input"
              />

              <input
                name="businessemail"
                type="email"
                placeholder="Business Email"
                value={formData.businessemail}
                onChange={handleChange}
                required
                className="input"
              />
              <input
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                className="input"
              />

              <input
                name="jobtitle"
                placeholder="Job Title"
                value={formData.jobtitle}
                onChange={handleChange}
                className="input"
              />

              {/* Country + Phone */}
              <div className="flex rounded-xl overflow-hidden border border-white/20 bg-black/60">
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="px-4 bg-black/80 text-gray-200 outline-none border-r border-white/20"
                >
                  <option>Pakistan (+92)</option>
                  <option>India (+91)</option>
                  <option>UAE (+971)</option>
                  <option>USA (+1)</option>
                  <option>UK (+44)</option>
                  <option>Canada (+1)</option>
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

              <select
                name="projecttype"
                value={formData.projecttype}
                onChange={handleChange}
                required
                className="input text-gray-300"
              >
                <option value="">Project Type</option>
                <option>AI Automation</option>
                <option>CRM Automation</option>
                <option>Web Application</option>
                <option>API Integration</option>
                <option>Custom Solution</option>
              </select>

              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="input text-gray-300"
              >
                <option value="">Estimated Budget</option>
                <option>Under $1,000</option>
                <option>$1,000 – $5,000</option>
                <option>$5,000 – $10,000</option>
                <option>$10,000+</option>
              </select>

              <textarea
                name="message"
                placeholder="Briefly describe your requirements"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                required
                className="md:col-span-2 input resize-none"
              />
            </div>

            {/* Submit */}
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
                  ✅ Message sent successfully. Our team will contact you soon.
                </p>
              )}

              {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
            </div>
          </form>
        </div>

        {/* Input styles */}
        <style jsx>{`
          .input {
            width: 100%;
            padding: 0.75rem 1rem;
            border-radius: 0.75rem;
            background: rgba(0, 0, 0, 0.65);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: white;
            outline: none;
          }
          .input::placeholder {
            color: #9ca3af;
          }
          .input:focus {
            border-color: #22d3ee;
          }
        `}</style>
      </section>
    </PageWrapper>
  );
}
