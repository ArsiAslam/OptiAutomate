"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [counters, setCounters] = useState({
    projects: 0,
    satisfaction: 0,
    clients: 0,
  });

  // Animated Counter Effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
          }
        });
      },
      { threshold: 0.5 },
    );

    const statsSection = document.getElementById("stats-section");
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      projects: 500,
      satisfaction: 98,
      clients: 50,
    };

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounters({
        projects: Math.floor(targets.projects * progress),
        satisfaction: Math.floor(targets.satisfaction * progress),
        clients: Math.floor(targets.clients * progress),
      });

      if (currentStep >= steps) {
        setCounters(targets);
        clearInterval(timer);
      }
    }, interval);
  };

  const faqs = [
    {
      question: "What types of automation services do you offer?",
      answer:
        "We specialize in CRM automations, AI agents, workflow optimizations, API integrations, and custom automation solutions tailored to your business needs.",
    },
    {
      question: "How long does it take to implement an automation solution?",
      answer:
        "Simple automations can be deployed in 1-2 weeks, while comprehensive AI systems may take 4-8 weeks. We provide a detailed timeline after assessing your requirements.",
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer:
        "Yes! We offer 24/7 support and maintenance packages to ensure your automation systems run smoothly.",
    },
    {
      question: "Can you integrate with our existing tools and software?",
      answer:
        "Absolutely! We work with popular platforms like Zapier, N8N, and can create custom API integrations for virtually any software.",
    },
    {
      question: "What industries do you serve?",
      answer:
        "We serve businesses across various industries including e-commerce, SaaS, healthcare, finance, real estate, and professional services.",
    },
    {
      question: "How do you ensure data security and privacy?",
      answer:
        "Security is our top priority. We implement industry-standard encryption, secure API connections, and compliance with data protection regulations.",
    },
  ];

  const navItems = [
    {
      name: "Home",
      href: "/",
      icon: "🏠",
      color: "text-cyan-600 dark:text-cyan-400",
    },
    {
      name: "Services",
      href: "/services",
      icon: "⚙️",
      color: "text-purple-600 dark:text-purple-400",
    },
    {
      name: "Projects",
      href: "/projects",
      icon: "💼",
      color: "text-orange-600 dark:text-orange-400",
    },
    {
      name: "Contact",
      href: "/contact",
      icon: "📧",
      color: "text-green-600 dark:text-green-400",
    },
  ];

  return (
    <main className="bg-white text-gray-900 dark:bg-black dark:text-white transition-colors duration-300">
      {/* ================= RESPONSIVE NAVIGATION ================= */}
      {/* Desktop Navigation (Side) */}
      <nav className="hidden md:block fixed right-4 top-1/2 transform -translate-y-1/2 z-50">
        <div className="flex flex-col items-center gap-3">
          {navItems.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative flex items-center"
            >
              {/* Tooltip */}
              <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                  {item.name}
                  <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-900 dark:bg-white rotate-45" />
                </div>
              </div>

              {/* Navigation Button */}
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-12 h-12 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-full group-hover:border-cyan-400/50 transition-all duration-300 group-hover:scale-110">
                  <span className={`text-xl ${item.color} transition-colors`}>
                    {item.icon}
                  </span>
                </div>

                {/* Active Indicator */}
                {item.href === "/" && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                )}
              </div>
            </Link>
          ))}
          <div className="h-16 w-0.5 bg-gradient-to-b from-cyan-500/30 to-transparent mt-2" />
        </div>
      </nav>

      {/* Mobile Navigation (Bottom) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-gray-200/50 dark:border-gray-800/50">
          <div className="flex justify-around items-center py-3 px-2">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex flex-col items-center"
              >
                <div
                  className={`relative w-12 h-12 flex flex-col items-center justify-center rounded-xl transition-all duration-300 ${item.href === "/" ? "bg-cyan-50 dark:bg-cyan-900/30" : ""}`}
                >
                  <span className={`text-2xl ${item.color} transition-colors`}>
                    {item.icon}
                  </span>
                  <span className="text-xs font-medium mt-1 text-gray-700 dark:text-gray-300">
                    {item.name}
                  </span>

                  {/* Active Indicator */}
                  {item.href === "/" && (
                    <div className="absolute -top-1 w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <PageWrapper>
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden pt-0 pb-16 md:pb-0">
          {/* Background Image - FIXED */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center bg-fixed animate-slow-zoom"
              style={{
                backgroundImage: "url(/picture/land.jpg)",
                backgroundAttachment: "fixed",
              }}
            />
          </div>

          {/* Overlays */}
          <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-600/20 to-blue-500/20 animate-gradient" />

          {/* Floating Particles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400/30 rounded-full animate-float-slow" />
            <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-400/30 rounded-full animate-float-medium" />
            <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-blue-400/30 rounded-full animate-float-fast" />
            <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-cyan-400/20 rounded-full animate-float-slow" />
            <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-purple-400/30 rounded-full animate-float-medium" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto w-full px-4 pt-16 md:pt-0">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-orange-500 animate-fade-in-up">
              Opti
              <span className="text-cyan-500 dark:text-cyan-400 inline-block animate-pulse-glow">
                Autom8
              </span>
            </h1>

            <p className="mt-4 sm:mt-6 text-gray-200 dark:text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed px-2 sm:px-0 animate-fade-in-up animation-delay-200">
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

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
              <Link
                href="/services"
                className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-black dark:text-white font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-cyan-500/50 dark:hover:shadow-cyan-500/30"
              >
                Explore Services
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl border border-gray-300/50 dark:border-white/30 bg-cyan-600 hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-300 text-base sm:text-lg font-medium hover:border-cyan-400/50 dark:hover:border-cyan-400/50"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Scroll Indicator - Hidden on Mobile */}
          <div className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 dark:border-white/40 rounded-full p-1">
              <div className="w-1.5 h-3 bg-white/60 dark:bg-white/70 rounded-full mx-auto animate-scroll-down" />
            </div>
          </div>
        </section>
      </PageWrapper>

      {/* ================= MOVING SERVICES SHOWCASE ================= */}
      <PageWrapper>
        <section className="relative px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent dark:via-cyan-500/10 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
                Our{" "}
                <span className="text-cyan-500 dark:text-cyan-400">
                  Services
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto px-4">
                Watch our services come to life
              </p>
            </div>

            {/* Services Container */}
            <div className="relative">
              {/* Mobile Grid */}
              <div className="md:hidden grid grid-cols-1 gap-4">
                {[
                  {
                    title: "CRM Automation",
                    desc: "Streamline customer relationships with intelligent automation",
                    icon: "📊",
                    gradient: "from-cyan-500 to-blue-500",
                  },
                  {
                    title: "AI Agents",
                    desc: "Deploy smart AI agents to handle complex tasks",
                    icon: "🤖",
                    gradient: "from-purple-500 to-pink-500",
                  },
                  {
                    title: "Workflow Optimization",
                    desc: "Transform business processes with automated workflows",
                    icon: "⚡",
                    gradient: "from-orange-500 to-red-500",
                  },
                  {
                    title: "API Integration",
                    desc: "Connect your tools seamlessly with custom integrations",
                    icon: "🔗",
                    gradient: "from-green-500 to-teal-500",
                  },
                ].map((service, i) => (
                  <div key={i} className="group">
                    <div className="relative h-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-transparent transition-all duration-300 overflow-hidden">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`}
                      />
                      <div className="absolute inset-[2px] bg-white dark:bg-gray-900 rounded-2xl" />

                      <div className="relative z-10">
                        <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                          {service.icon}
                        </div>
                        <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Carousel - MOVING ANIMATION RESTORED */}
              <div className="hidden md:block relative overflow-hidden">
                <div className="flex gap-4 lg:gap-6 animate-slide-services">
                  {[
                    {
                      title: "CRM Automation",
                      desc: "Streamline customer relationships with intelligent automation",
                      icon: "📊",
                      gradient: "from-cyan-500 to-blue-500",
                    },
                    {
                      title: "AI Agents",
                      desc: "Deploy smart AI agents to handle complex tasks autonomously",
                      icon: "🤖",
                      gradient: "from-purple-500 to-pink-500",
                    },
                    {
                      title: "Workflow Optimization",
                      desc: "Transform business processes with automated workflows",
                      icon: "⚡",
                      gradient: "from-orange-500 to-red-500",
                    },
                    {
                      title: "API Integration",
                      desc: "Connect your tools seamlessly with custom integrations",
                      icon: "🔗",
                      gradient: "from-green-500 to-teal-500",
                    },
                    {
                      title: "Data Analytics",
                      desc: "Gain insights with automated data processing and reporting",
                      icon: "📈",
                      gradient: "from-blue-500 to-indigo-500",
                    },
                    {
                      title: "Custom Solutions",
                      desc: "Tailored automation solutions for your unique needs",
                      icon: "🎯",
                      gradient: "from-pink-500 to-purple-500",
                    },
                    // Duplicate for seamless loop
                    {
                      title: "CRM Automation",
                      desc: "Streamline customer relationships with intelligent automation",
                      icon: "📊",
                      gradient: "from-cyan-500 to-blue-500",
                    },
                    {
                      title: "AI Agents",
                      desc: "Deploy smart AI agents to handle complex tasks autonomously",
                      icon: "🤖",
                      gradient: "from-purple-500 to-pink-500",
                    },
                    {
                      title: "Workflow Optimization",
                      desc: "Transform business processes with automated workflows",
                      icon: "⚡",
                      gradient: "from-orange-500 to-red-500",
                    },
                  ].map((service, i) => (
                    <div
                      key={i}
                      className="min-w-[300px] lg:min-w-[350px] group flex-shrink-0"
                    >
                      <div className="relative h-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl lg:rounded-3xl p-6 lg:p-8 hover:border-transparent transition-all duration-500 overflow-hidden">
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl lg:rounded-3xl`}
                        />
                        <div className="absolute inset-[2px] bg-white dark:bg-gray-900 rounded-2xl lg:rounded-3xl" />

                        <div className="relative z-10">
                          <div className="text-5xl lg:text-6xl mb-4 lg:mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                            {service.icon}
                          </div>
                          <h3 className="text-xl lg:text-2xl font-bold mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm lg:text-base leading-relaxed">
                            {service.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="hidden md:flex justify-center mt-8 gap-2">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </section>
      </PageWrapper>

      {/* ================= WHY CHOOSE US ================= */}
      <PageWrapper>
        <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4">
              Why{" "}
              <span className="text-cyan-500 dark:text-cyan-400">
                Choose Us
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto px-4">
              We deliver cutting-edge automation solutions that save time,
              increase productivity, and scale your business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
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
                className="group bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 hover:border-cyan-300/50 dark:hover:border-cyan-400/50 hover:shadow-lg sm:hover:shadow-xl hover:shadow-cyan-500/10 dark:hover:shadow-cyan-500/20 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm lg:text-base leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>

      {/* ================= TECHNOLOGIES ================= */}
      <PageWrapper>
        <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-24 max-w-6xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 sm:mb-6">
            Our <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 lg:mb-16 max-w-3xl mx-auto text-sm sm:text-base">
            We use modern, scalable technologies to build reliable automation
            systems.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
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
                logo: "/picture/nexty.svg",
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
                className="flex flex-col items-center justify-center gap-2 sm:gap-3 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg sm:rounded-xl lg:rounded-2xl p-4 sm:p-6 lg:p-8 min-h-[100px] sm:min-h-[120px] lg:min-h-[140px] hover:border-cyan-400/40 hover:bg-cyan-500/5 transition-all duration-300 group"
              >
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 xl:h-12 xl:w-12 object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <span className="font-semibold text-xs sm:text-sm lg:text-base group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>

      {/* ================= ANIMATED STATS SECTION ================= */}
      <PageWrapper>
        <section
          id="stats-section"
          className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-blue-500/10 dark:from-cyan-500/20 dark:via-purple-500/20 dark:to-blue-500/20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-cyan-600 dark:text-cyan-400 mb-1 sm:mb-2">
                  {counters.projects}+
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm lg:text-base">
                  Projects
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-cyan-600 dark:text-cyan-400 mb-1 sm:mb-2">
                  {counters.satisfaction}%
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm lg:text-base">
                  Satisfaction
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-cyan-600 dark:text-cyan-400 mb-1 sm:mb-2">
                  24/7
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm lg:text-base">
                  Support
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-cyan-600 dark:text-cyan-400 mb-1 sm:mb-2">
                  {counters.clients}+
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm lg:text-base">
                  Clients
                </div>
              </div>
            </div>
          </div>
        </section>
      </PageWrapper>

      {/* ================= FAQ SECTION ================= */}
      <PageWrapper>
        <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4">
              Frequently Asked{" "}
              <span className="text-cyan-500 dark:text-cyan-400">
                Questions
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
              Find everything you need to know about our automation services.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 hover:border-cyan-400/50 dark:hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/5 dark:hover:shadow-cyan-500/10"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between gap-4 transition-colors"
                >
                  <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 dark:text-white pr-4">
                    {faq.question}
                  </h3>
                  <div
                    className={`flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center transition-transform duration-300 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-cyan-600 dark:text-cyan-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-5">
                    <div className="pt-2 border-t border-gray-200 dark:border-gray-800">
                      <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm lg:text-base leading-relaxed mt-3">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions CTA */}
          <div className="mt-8 sm:mt-12 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
              Still have questions?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 rounded-lg sm:rounded-xl bg-cyan-500 hover:bg-cyan-400 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white font-semibold text-sm sm:text-base transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-cyan-500/30"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </PageWrapper>

      {/* ================= CTA ================= */}
      <PageWrapper>
        <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 text-center relative overflow-hidden">
          {/* Background Animation */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-3xl" />
          </div>

          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 lg:mb-6 px-4">
              Let's Build Your{" "}
              <span className="text-cyan-500 dark:text-cyan-400">
                AI Automation
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 lg:mb-10 px-4">
              Share your idea and we'll automate it with AI Agents and CRM
              workflows.
            </p>
            <div className="px-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-600 dark:to-blue-700 text-white font-semibold text-sm sm:text-base lg:text-lg hover:from-cyan-400 hover:to-blue-500 dark:hover:from-cyan-500 dark:hover:to-blue-600 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-cyan-500/30 dark:hover:shadow-cyan-500/20"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </section>
      </PageWrapper>

      {/* ================= ANIMATION STYLES ================= */}
      <style jsx>{`
        /* Hide scrollbar for carousel */
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        /* Scroll down animation */
        @keyframes scroll-down {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(12px);
            opacity: 0;
          }
        }

        /* Hero animations */
        @keyframes slow-zoom {
          0%,
          100% {
            transform: scale(1.1);
          }
          50% {
            transform: scale(1.15);
          }
        }

        @keyframes gradient {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          33% {
            transform: translateY(-20px) translateX(10px);
          }
          66% {
            transform: translateY(-10px) translateX(-10px);
          }
        }

        @keyframes float-medium {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-30px) translateX(-15px);
          }
        }

        @keyframes float-fast {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          33% {
            transform: translateY(-15px) translateX(-20px);
          }
          66% {
            transform: translateY(-25px) translateX(10px);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        /* Moving services animation */
        @keyframes slide-services {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-324px * 6 - 24px * 6));
          }
        }

        @media (min-width: 1024px) {
          @keyframes slide-services {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-374px * 6 - 24px * 6));
            }
          }
        }

        .animate-scroll-down {
          animation: scroll-down 2s ease-in-out infinite;
        }

        .animate-slow-zoom {
          animation: slow-zoom 20s ease-in-out infinite;
        }

        .animate-gradient {
          animation: gradient 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        .animate-float-medium {
          animation: float-medium 6s ease-in-out infinite;
        }

        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-slide-services {
          animation: slide-services 30s linear infinite;
          width: max-content;
        }

        .animate-slide-services:hover {
          animation-play-state: paused;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        /* Responsive adjustments */
        @media (max-width: 640px) {
          section:first-child {
            padding-top: 80px !important;
            padding-bottom: 100px !important;
          }

          h1 {
            font-size: 2.5rem !important;
          }

          a {
            font-size: 0.875rem !important;
            padding: 0.75rem 1rem !important;
          }
        }

        @media (max-width: 768px) {
          .px-4 {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }

          section {
            padding-top: 3rem !important;
            padding-bottom: 3rem !important;
          }
        }

        /* Ensure proper spacing for mobile navigation */
        @media (max-width: 768px) {
          main {
            padding-bottom: 80px;
          }
        }

        /* Smooth transitions */
        * {
          transition:
            background-color 0.3s ease,
            border-color 0.3s ease,
            color 0.3s ease;
        }
      `}</style>
    </main>
  );
}
