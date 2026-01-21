import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <PageWrapper>
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 animate-slowZoom"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1920&q=80)",
            }}
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/70" />

          {/* Animated gradient glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-600/20 to-blue-500/20 animate-gradientMove" />

          {/* Content */}
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold">
              Opti<span className="text-cyan-400">Automate</span>
            </h1>

            <p className="mt-6 text-gray-300 text-lg">
              Smart AI-powered automation solutions for businesses. Focused on{" "}
              <strong>CRM Automations</strong>, <strong>AI Agents</strong>, and{" "}
              <strong>Workflow Optimizations</strong>.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap justify-center">
              <Link
                href="/services"
                className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
              >
                Explore Services
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </PageWrapper>

      {/* Why Choose Us */}
      <PageWrapper>
        <section className="px-6 py-32 max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            Why <span className="text-cyan-400">Choose Us</span>
          </h2>
          <p className="text-gray-400 mb-16 max-w-3xl mx-auto">
            At OptiAutomate, we deliver cutting-edge automation solutions that
            save time, increase productivity, and scale your business with
            AI-powered tools.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "AI-Driven Solutions",
                desc: "Leverage advanced AI agents to automate complex workflows and processes.",
                icon: "https://img.icons8.com/ios-filled/80/00ffff/artificial-intelligence.png",
              },
              {
                title: "CRM Automations",
                desc: "Streamline customer management with automated CRM workflows.",
                icon: "https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/external-crm-sales-flaticons-lineal-color-flat-icons-3.png",
              },
              {
                title: "Scalable & Reliable",
                desc: "Build systems that grow with your business without breaking a sweat.",
                icon: "https://img.icons8.com/ios-filled/80/00ffff/cloud.png",
              },
              {
                title: "Integrations",
                desc: "Connect with top workflow tools like Zapier and N8N for seamless automation.",
                icon: "https://cdn.worldvectorlogo.com/logos/zapier.svg",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-white/5 p-6 rounded-3xl border border-white/10 hover:bg-cyan-500/10 transition flex flex-col items-center gap-4"
              >
                <img
                  src={card.icon}
                  alt={card.title}
                  className="h-16 w-16 object-contain"
                />
                <h3 className="text-lg font-semibold text-gray-100">
                  {card.title}
                </h3>
                <p className="text-gray-300 text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>

      {/* Our Technologies */}
      <PageWrapper>
        <section className="px-6 py-32 max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Our <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="text-gray-400 mb-16 max-w-3xl mx-auto">
            We build reliable AI automation systems using modern technologies
            that scale with your business.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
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
                className="flex flex-col items-center justify-center gap-4
          bg-white/5 border border-white/10 rounded-2xl
          p-8 min-h-[170px]
          hover:border-cyan-400/40 hover:bg-cyan-500/5
          transition"
              >
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="h-14 w-14 object-contain"
                />
                <span className="text-gray-200 font-semibold text-sm">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>

      {/* Contact CTA */}
      <PageWrapper>
        <section className="px-6 py-32 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Let’s Build Your{" "}
            <span className="text-cyan-400">AI Automation</span>
          </h2>
          <p className="text-gray-400 mb-10">
            Share your idea and we’ll automate it with AI Agents, CRM workflows,
            and scalable solutions.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-semibold text-lg"
          >
            Contact Us
          </Link>
        </section>
      </PageWrapper>
    </main>
  );
}
