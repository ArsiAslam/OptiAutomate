"use client";

import Image from "next/image";

const PROJECTS = [
  {
    id: 1,
    title: "AI Dashboard",
    desc: "Interactive AI-powered analytics platform.",
    image: "/picture/p1.avif",
  },
  {
    id: 2,
    title: "Automation Bot",
    desc: "Smart AI agent for CRM automation.",
    image: "/portfolio/p2.avif",
  },
  {
    id: 3,
    title: "Web App Design",
    desc: "Responsive web applications with AI integration.",
    image: "/portfolio/p3.avif",
  },
  {
    id: 4,
    title: "Mobile App UI",
    desc: "User-centric mobile experience with automation features.",
    image: "/portfolio/p4.avif",
  },
  {
    id: 5,
    title: "Robotics AI",
    desc: "AI-assisted robotics system for industrial automation.",
    image: "/portfolio/p5.avif",
  },
  {
    id: 6,
    title: "Smart Workflow",
    desc: "End-to-end workflow automation platform.",
    image: "/portfolio/p6.avif",
  },
];

export default function PortfolioGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {PROJECTS.map((project) => (
        <div
          key={project.id}
          className="relative overflow-hidden rounded-3xl cursor-pointer group"
        >
          <Image
            src={project.image}
            alt={project.title}
            width={500}
            height={350}
            className="w-full h-[250px] sm:h-[300px] lg:h-[350px] object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-center p-4">
            <h3 className="text-xl font-bold text-white mb-2">
              {project.title}
            </h3>
            <p className="text-gray-200 text-sm">{project.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
