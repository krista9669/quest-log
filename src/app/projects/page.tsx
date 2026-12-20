// app/projects/page.tsx
"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import PageHeader from "@/components/PageHeader";
import VelocityPreview from "@/components/VelocityPreview";

const projects = [
  {
    name: "git-repository-forensics",
    description:
      "A database-driven Git repository intelligence platform for change coupling, developer activity, code hotspots, ownership analysis and reviewer recommendations.",
    tags: ["TypeScript", "PostgreSQL", "Neo4j", "Redis", "Next.js"],
    url: "https://github.com/krista9669/git-repository-forensics",
  },
  {
    name: "pose-to-cloth-prediction",
    description:
      "Machine learning-based pose-to-cloth prediction using neural networks, PCA, ReLU and Adam for fast, interactive garment deformation.",
    tags: ["Python", "Machine Learning", "PCA", "Neural Networks"],
    url: "https://github.com/krista9669/pose-to-cloth-prediction",
  },
  {
    name: "velocity",
    description:
      "A 3D low-poly browser racing game with custom vehicles, arcade physics, drifting, dynamic cameras, race timing and procedural circuits.",
    tags: ["JavaScript", "Three.js", "Vite", "Web Audio"],
    url: "https://github.com/krista9669/velocity",
  },
  {
    name: "Electronics Store Inventory Management System",
    description:
      "A team software engineering project for inventory management, reporting, dashboards, authentication, security and automated testing.",
    tags: ["Python", "Software Engineering", "Inventory", "Testing"],
    url: "https://github.com/krista9669/Electronics-Store-Inventory-Management-System",
  },
  {
    name: "distributed-search-engine",
    description:
      "A four-node distributed search system using HDFS, Spark, Iceberg and a FastAPI/React serving tier with BM25 and PageRank ranking.",
    tags: ["Python", "Spark", "HDFS", "Iceberg", "FastAPI", "React"],
    url: "https://github.com/krista9669/distributed-search-engine",
  },
  {
    name: "quest-log",
    description:
      "A collection of projects, experiences and side quests, built as an interactive Next.js portfolio for documenting what I learn and create.",
    tags: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
    url: "https://github.com/krista9669/quest-log",
  },
];

const highlights = [
  "Repository analytics and database systems",
  "Distributed data processing and search",
  "Machine learning and 3D web experiences",
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Normalized -0.5..0.5 offset from card center, drives the tilt
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 20, mass: 0.4 };
  const rotateX = useSpring(
    useTransform(tiltY, [-0.5, 0.5], [9, -9]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(tiltX, [-0.5, 0.5], [-9, 9]),
    springConfig
  );

  // 0..100% position within the card, drives the spotlight gradient
  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(50);
  const spotlightBackground = useMotionTemplate`radial-gradient(280px circle at ${spotlightX}% ${spotlightY}%, rgba(34,211,238,0.16), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    tiltX.set(relX - 0.5);
    tiltY.set(relY - 0.5);
    spotlightX.set(relX * 100);
    spotlightY.set(relY * 100);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.a
      ref={cardRef}
      href={project.url}
      target="_blank"
      rel="noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 800 }
      }
      whileHover={{ y: prefersReducedMotion ? 0 : -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      animate={{
        boxShadow: isHovered
          ? "0 0 0 1px rgba(34,211,238,0.5), 0 20px 45px -15px rgba(34,211,238,0.25)"
          : "0 0 0 0 rgba(34,211,238,0)",
      }}
      className={`group relative overflow-hidden rounded-[1.75rem] border bg-slate-900/80 p-5 transition-colors duration-300 hover:bg-slate-900/95 ${
        isHovered ? "border-cyan-400/60" : "border-slate-700"
      }`}
    >
      {/* Spotlight glow that follows the cursor */}
      {!prefersReducedMotion && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBackground }}
        />
      )}

      <div className="relative">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="text-base sm:text-lg font-semibold text-white">
            {project.name}
          </h3>
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
              isHovered
                ? "bg-cyan-500/30 text-cyan-100"
                : "bg-slate-700/40 text-slate-300"
            }`}
          >
            GitHub
          </span>
        </div>
        <p className="text-sm leading-6 text-slate-300">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-cyan-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-cyan-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen text-white">
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <section className="mb-8 sm:mb-10 rounded-4xl border border-slate-700 bg-slate-950/85 p-6 sm:p-8 shadow-2xl shadow-cyan-500/10 ring-1 ring-slate-700/60">
          <PageHeader
            className="mb-6 sm:mb-8"
            eyebrow="What I've built"
            title="Projects"
            description="The six projects pinned on my GitHub profile, spanning repository intelligence, distributed systems, machine learning, 3D web development and software engineering."
          />
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-[1.75rem] border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm sm:text-base text-slate-300 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900/95"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 sm:mt-10 rounded-4xl border border-slate-700 bg-slate-950/85 p-6 sm:p-8 shadow-2xl shadow-slate-950/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Project Gallery
            </h2>
            <a
              href="https://github.com/krista9669?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              View GitHub Repos
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

      </main>
      <VelocityPreview />
    </div>
  );
}