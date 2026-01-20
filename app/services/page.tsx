import PageWrapper from "@/components/PageWrapper";

export default function Services() {
  return (
    <PageWrapper>
      <section className="px-6 py-32 max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-8">
          Our <span className="text-cyan-400">Services</span>
        </h1>
        <p className="text-gray-400 mb-12 max-w-3xl mx-auto">
          We provide cutting-edge AI automation services to streamline
          workflows, enhance productivity, and scale businesses with intelligent
          solutions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {[
            {
              title: "AI Workflow Automation",
              desc: "Automate repetitive tasks using AI agents and smart workflows.",
              icon: "https://img.icons8.com/ios-filled/80/00ffff/artificial-intelligence.png",
            },
            {
              title: "CRM Automation",
              desc: "Integrate and optimize your customer relationship workflows.",
              icon: "https://img.icons8.com/ios-filled/80/00ffff/contacts.png",
            },
            {
              title: "Custom AI Agents",
              desc: "Build intelligent agents tailored for your business needs.",
              icon: "https://img.icons8.com/ios-filled/80/00ffff/robot.png",
            },
          ].map((service, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-4 bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-cyan-500/10 transition"
            >
              <img
                src={service.icon}
                alt={service.title}
                className="h-16 w-16 object-contain"
              />
              <h3 className="text-lg font-semibold text-gray-100">
                {service.title}
              </h3>
              <p className="text-gray-300 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
