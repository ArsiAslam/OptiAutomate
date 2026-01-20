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
          <h2 className="text-4xl font-bold mb-8">
            Our <span className="text-cyan-400">Core Technologies</span>
          </h2>
          <p className="text-gray-400 mb-12 max-w-3xl mx-auto">
            We focus on building powerful <strong>AI Automations</strong>,
            intelligent <strong>AI Agents</strong>, and scalable{" "}
            <strong>CRM Automations</strong> using trusted workflow platforms
            like <strong>Zapier</strong>. We also leverage modern development
            stacks for robust solutions.
          </p>

          {/* Priority AI / Automation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-16 justify-items-center">
            {[
              {
                name: "AI Automations",
                logo: "https://img.icons8.com/ios-filled/100/00ffff/artificial-intelligence.png",
              },
              {
                name: "AI Agents",
                logo: "https://img.icons8.com/ios-filled/100/00ffff/robot.png",
              },
              {
                name: "Zapier",
                logo: "https://cdn.worldvectorlogo.com/logos/zapier.svg",
              },
            ].map((tech, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-4 bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-cyan-500/10 transition relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 via-purple-600/10 to-blue-500/0 blur-2xl opacity-0 hover:opacity-30 transition" />
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="h-20 w-20 object-contain z-10"
                />
                <span className="text-lg font-semibold text-gray-100 z-10">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>

          {/* Supporting Tech Stack */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 justify-items-center">
            {[
              {
                name: "React",
                logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
              },
              {
                name: "Node.js",
                logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
              },
              {
                name: "Next.js",
                logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
              },
              {
                name: "MongoDB",
                logo: "https://webassets.mongodb.com/_com_assets/cms/mongodb_logo1-76twgcu2dm.png",
              },
            ].map((tech, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-cyan-500/10 transition"
              >
                {tech.logo && (
                  <img
                    src={tech.logo}
                    alt={tech.name}
                    className="h-16 w-16 object-contain"
                  />
                )}

                <span className="text-gray-200 font-semibold">{tech.name}</span>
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
