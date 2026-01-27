"use client";

import { useEffect, useRef, useState } from "react";
import PageWrapper from "@/components/PageWrapper";
import Image from "next/image";

const PROJECTS = [
  {
    id: 1,
    title: "AI Dashboard",
    desc: "Interactive AI-powered analytics platform for businesses.",
    image: "/picture/p1.jpg",
  },
  {
    id: 2,
    title: "Automation Bot",
    desc: "Smart AI agent for CRM automation workflows.",
    image: "/picture/p2.jpg",
  },
  {
    id: 3,
    title: "Web App Design",
    desc: "Responsive web applications with AI integration.",
    image: "/picture/p3.jpg",
  },
  {
    id: 4,
    title: "Mobile App UI",
    desc: "User-centric mobile experience with automation features.",
    image: "/picture/p5.jpg",
  },
  {
    id: 5,
    title: "Robotics AI",
    desc: "AI-assisted robotics system for industrial automation.",
    image: "/picture/p4.jpg",
  },
  {
    id: 6,
    title: "Smart Workflow",
    desc: "End-to-end workflow automation platform with dashboards.",
    image: "/picture/p6.jpg",
  },
];

const LOAD_COUNT = 2;

function ProjectCard({ project, reverse }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`flex flex-col md:flex-row items-center gap-12 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Image */}
      <div className="md:w-1/2 relative overflow-hidden rounded-3xl shadow-lg">
        {visible ? (
          <Image
            src={project.image}
            alt={project.title}
            width={700}
            height={450}
            className="w-full h-[380px] object-cover transition-transform duration-500 hover:scale-105 rounded-3xl"
          />
        ) : (
          <div className="w-full h-[380px] bg-gray-700 dark:bg-gray-300 animate-pulse rounded-3xl" />
        )}
      </div>

      {/* Content */}
      <div className="md:w-1/2">
        <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
        <p className="text-gray-400 mb-6">{project.desc}</p>
        <button className="px-6 py-3 rounded-xl bg-cyan-500/20 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition">
          View Case Study
        </button>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [visibleCount, setVisibleCount] = useState(LOAD_COUNT);
  const loadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loadRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + LOAD_COUNT, PROJECTS.length),
          );
        }
      },
      { threshold: 0.6 },
    );

    observer.observe(loadRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white transition-colors duration-300">
      {/* Decorative overlay for subtle particles or pattern */}
      <div className="absolute inset-0 bg-[url('/images/texture.svg')] bg-repeat opacity-5 pointer-events-none" />

      {/* Hero Section */}
      <PageWrapper>
        <section className="relative h-[70vh] flex items-center justify-center text-center">
          <div className="absolute inset-0 brightness-50">
            <Image
              src="/picture/her.jpg"
              alt="Projects Hero"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Our <span className="text-cyan-400">Projects</span>
            </h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Explore our high-quality portfolio of AI automation, dashboards,
              and web apps.
            </p>
          </div>
        </section>
      </PageWrapper>

      {/* Projects List */}
      <PageWrapper>
        <section className="max-w-6xl mx-auto px-6 py-24 space-y-32">
          {PROJECTS.slice(0, visibleCount).map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={i % 2 !== 0}
            />
          ))}

          {/* Lazy-load trigger */}
          {visibleCount < PROJECTS.length && (
            <div
              ref={loadRef}
              className="h-20 flex items-center justify-center text-gray-400"
            >
              Loading more projects…
            </div>
          )}
        </section>
      </PageWrapper>
    </main>
  );
}
