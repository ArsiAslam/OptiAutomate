import PageWrapper from "@/components/PageWrapper";

export default function Services() {
  const services = [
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
    {
      title: "Data Analytics & Insights",
      desc: "Transform data into actionable insights with AI-powered analytics.",
      icon: "https://img.icons8.com/ios-filled/80/00ffff/combo-chart.png",
    },
    {
      title: "Integration Services",
      desc: "Seamlessly connect your systems with Zapier, N8N, or custom APIs.",
      icon: "https://img.icons8.com/ios-filled/80/00ffff/api.png",
    },
    {
      title: "Custom AI Solutions",
      desc: "Tailored AI models and automation strategies for unique business challenges.",
      icon: "https://img.icons8.com/ios-filled/80/00ffff/settings.png",
    },
    {
      title: "AI Chatbots & Assistants",
      desc: "Smart AI chatbots for support, sales, and internal automation.",
      icon: "https://img.icons8.com/ios-filled/80/00ffff/chat.png",
    },
    {
      title: "Custom Automation Dashboards",
      desc: "Centralized dashboards to monitor and control all automations.",
      icon: "https://img.icons8.com/ios-filled/80/00ffff/dashboard.png",
    },
    {
      title: "Custom Websites & Web Apps",
      desc: "High-performance, AI-powered websites and web applications.",
      icon: "https://img.icons8.com/ios-filled/80/00ffff/domain.png",
    },
  ];

  return (
    <PageWrapper>
      <section className="relative px-6 py-32 overflow-hidden">
        {/* Hero Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-purple-600/10 to-blue-500/15" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Our <span className="text-cyan-400">Services</span>
          </h1>

          <p className="text-gray-200 mb-12 max-w-3xl mx-auto text-base md:text-lg">
            Cutting-edge AI automation solutions designed to streamline
            workflows, boost productivity, and scale your business with
            intelligent tools.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {services.map((service, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-4 
                bg-black/50 p-6 sm:p-8 rounded-2xl border border-white/10 
                hover:bg-cyan-500/20 transition shadow-md"
              >
                <img
                  src={service.icon}
                  alt={service.title}
                  className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
                />
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
