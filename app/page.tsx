import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";

export default function Home() {
  return (
    <main className="bg-white text-gray-900 dark:bg-black dark:text-white transition-colors duration-300">
      {/* ================= HERO SECTION ================= */}
      <PageWrapper>
        <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center scale-110"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1920&q=80)",
              }}
            />
          </div>

          {/* Overlays */}
          <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-600/20 to-blue-500/20" />

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto w-full px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Opti
              <span className="text-cyan-500 dark:text-cyan-400">Autom8</span>
            </h1>

            <p className="mt-4 sm:mt-6 text-gray-200 dark:text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed px-2 sm:px-0">
              Smart AI-powered automation solutions for businesses. Focused on{" "}
              <strong className="font-semibold text-cyan-300">
                CRM Automations
              </strong>
              ,{" "}
              <strong className="font-semibold text-cyan-300">AI Agents</strong>
              , and{" "}
              <strong className="font-semibold text-cyan-300">
                Workflow Optimizations
              </strong>
              .
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <Link
                href="/services"
                className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-black dark:text-white font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-cyan-500/20"
              >
                Explore Services
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl border border-gray-300/50 dark:border-white/30 bg-white/5 dark:bg-white/5 backdrop-blur-sm hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-300 text-base sm:text-lg font-medium"
              >
                Contact Us
              </Link>
              <Link
                href="/projects"
                className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl border border-gray-300/50 dark:border-white/30 bg-white/5 dark:bg-white/5 backdrop-blur-sm hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-300 text-base sm:text-lg font-medium"
              >
                Our Projects
              </Link>
            </div>
          </div>
        </section>
      </PageWrapper>

      {/* ================= WHY CHOOSE US ================= */}
      <PageWrapper>
        <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Why{" "}
              <span className="text-cyan-500 dark:text-cyan-400">
                Choose Us
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto px-4">
              At OptiAutom8, we deliver cutting-edge automation solutions that
              save time, increase productivity, and scale your business with
              AI-powered tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-0">
            {[
              {
                title: "AI-Driven Solutions",
                desc: "Advanced AI agents to automate complex workflows.",
                icon: "🤖",
              },
              {
                title: "CRM Automations",
                desc: "Automated CRM workflows that scale effortlessly.",
                icon: "📊",
              },
              {
                title: "Scalable & Reliable",
                desc: "Systems that grow with your business.",
                icon: "⚡",
              },
              {
                title: "Integrations",
                desc: "Zapier, N8N & custom API integrations.",
                icon: "🔗",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="group bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:border-cyan-300/50 dark:hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/5 dark:hover:shadow-cyan-500/10 transition-all duration-300"
              >
                <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>

      {/* ================= TECHNOLOGIES ================= */}
      <PageWrapper>
        <section className="px-4 sm:px-6 py-20 sm:py-32 max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-bold mb-6">
            Our <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-12 sm:mb-16 max-w-3xl mx-auto text-sm sm:text-base">
            We use modern, scalable technologies to build reliable automation
            systems.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-8">
            {[
              {
                name: "Zapier",
                logo: "https://cdn.worldvectorlogo.com/logos/zapier.svg",
              },
              {
                name: "React",
                logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
              },
              {
                name: "Next.js",
                logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
              },
              {
                name: "Node.js",
                logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
              },
              {
                name: "Python",
                logo: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
              },
              {
                name: "C++",
                logo: "https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg",
              },
              {
                name: "PostgreSQL",
                logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
              },
              {
                name: "MongoDB",
                logo: "https://webassets.mongodb.com/_com_assets/cms/mongodb_logo1-76twgcu2dm.png",
              },
            ].map((tech, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center gap-3 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-6 sm:p-8 min-h-[140px] sm:min-h-[170px] hover:border-cyan-400/40 hover:bg-cyan-500/5 transition"
              >
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="h-10 w-10 sm:h-14 sm:w-14 object-contain"
                />
                <span className="font-semibold text-xs sm:text-sm">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>

      {/* ================= CTA ================= */}
      <PageWrapper>
        <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4">
              Let's Build Your{" "}
              <span className="text-cyan-500 dark:text-cyan-400">
                AI Automation
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg mb-8 sm:mb-10 px-4">
              Share your idea and we'll automate it with AI Agents and CRM
              workflows.
            </p>
            <div className="px-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-600 dark:to-blue-700 text-white font-semibold text-base sm:text-lg hover:from-cyan-400 hover:to-blue-500 dark:hover:from-cyan-500 dark:hover:to-blue-600 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-cyan-500/30 dark:hover:shadow-cyan-500/20"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </section>
      </PageWrapper>
    </main>
  );
}
