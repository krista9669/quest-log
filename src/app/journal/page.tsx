// app/blog/page.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { SiMedium } from "react-icons/si";
import PageHeader from "@/components/PageHeader";

type JournalEntry = {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  remainder: string;
  tags: string[];
  link?: { label: string; url: string };
};

const journalEntries: JournalEntry[] = [
  {
    id: "pose-to-cloth-learning",
    date: "December 20, 2026",
    title: "Learning from Pose-to-Cloth Prediction",
    excerpt:
      "This project explores how a neural network can predict how clothing changes shape as a person moves.",
    remainder:
      "PCA reduces the shape data, while a neural network trained with ReLU and Adam learns the link between pose and cloth deformation. It’s a practical look at turning model predictions into responsive graphics.",
    tags: ["Machine Learning", "Pose-to-Cloth", "PCA", "Neural Networks"],
    link: {
      label: "View Pose-to-Cloth Prediction",
      url: "https://github.com/krista9669/pose-to-cloth-prediction",
    },
  },
  {
    id: "distributed-search",
    date: "November 12, 2026",
    title: "Building Search Across a Distributed Data Pipeline",
    excerpt:
      "This search engine separates document ingestion, indexing, ranking, and serving so each stage can scale and be tested independently.",
    remainder:
      "HDFS stores documents; Spark builds the inverted index and distributed PageRank; Iceberg tracks updates. FastAPI serves prepared Parquet data to a React interface, creating a clear path from raw data to search results.",
    tags: ["Distributed Systems", "Spark", "HDFS", "Iceberg", "Search"],
    link: {
      label: "View Distributed Search Engine",
      url: "https://github.com/krista9669/distributed-search-engine",
    },
  },
  {
    id: "repository-forensics",
    date: "October 19, 2026",
    title: "Repository History as a Multi-Database System",
    excerpt:
      "Git history can show code ownership, change hotspots, and where project knowledge is concentrated.",
    remainder:
      "The project combines PostgreSQL for structured data, Neo4j for contributor-file relationships, Redis for caching and jobs, and pgvector for semantic commit search. Together, they make repository patterns easier to explore.",
    tags: ["Repository Mining", "PostgreSQL", "Neo4j", "Redis"],
    link: {
      label: "View Git Repository Forensics",
      url: "https://github.com/krista9669/git-repository-forensics",
    },
  },
];

function getReadTime(entry: JournalEntry) {
  const wordCount = `${entry.excerpt} ${entry.remainder}`
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

const pageFlipVariants = {
  center: (direction: number) => ({
    opacity: 1,
    rotateY: 0,
    transformOrigin: direction > 0 ? "left center" : "right center",
    zIndex: 0,
  }),
  exit: (direction: number) => ({
    opacity: 0,
    rotateY: direction > 0 ? -95 : 95,
    transformOrigin: direction > 0 ? "left center" : "right center",
    zIndex: 2,
  }),
};

function JournalEntryCard({
  entry,
  index,
  direction,
}: {
  entry: JournalEntry;
  index: number;
  direction: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const readTime = getReadTime(entry);

  return (
    <motion.article
      id={entry.id}
      aria-label={`Journal entry ${index + 1}: ${entry.title}`}
      custom={direction}
      variants={pageFlipVariants}
      initial={false}
      animate="center"
      exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.55, ease: "easeInOut" }}
      style={{ backfaceVisibility: "hidden" }}
      className="col-start-1 row-start-1 relative rounded-3xl border border-slate-700 bg-slate-950/90 p-1 shadow-xl shadow-black/20"
    >
      <div className="flex min-h-[34rem] flex-col rounded-[1.35rem] bg-slate-900 px-7 py-8 text-slate-100 sm:min-h-[40rem] sm:px-12 sm:py-11 lg:px-16">
        <div className="flex items-center justify-between gap-4 border-b border-slate-700 pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Journal / Field Notes
          </p>
          <time className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400 sm:text-sm">
            {entry.date}
          </time>
        </div>

        <h2 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-white sm:mt-10 sm:text-5xl">
          {entry.title}
        </h2>

        <div className="mt-6 flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-8 border-l-2 border-cyan-400/70 pl-5 text-xl leading-9 text-slate-200 sm:mt-10 sm:text-2xl sm:leading-10">
          {entry.excerpt}
        </p>

        <div className="mt-8 border-t border-slate-700 pt-7 sm:mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Project notes
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
            {entry.remainder}
          </p>
        </div>

        {entry.link && (
          <a
            href={entry.link.url}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-base font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition hover:text-cyan-200"
          >
            {entry.link.label}
            <ExternalLink aria-hidden="true" size={17} />
          </a>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-700 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          <span>Entry {String(index + 1).padStart(2, "0")}</span>
          <span>{readTime} min read</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function JournalPage() {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState(1);
  const currentEntry = journalEntries[currentIndex];

  const navigateEntry = useCallback((index: number) => {
    const nextIndex = Math.max(0, Math.min(index, journalEntries.length - 1));
    const nextEntry = journalEntries[nextIndex];
    setFlipDirection(nextIndex >= currentIndex ? 1 : -1);
    setCurrentIndex(nextIndex);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}#${nextEntry.id}`
    );
  }, [currentIndex]);

  useEffect(() => {
    const selectEntryFromHash = () => {
      const entryId = decodeURIComponent(window.location.hash.slice(1));
      const entryIndex = journalEntries.findIndex(
        (entry) => entry.id === entryId
      );
      if (entryIndex >= 0) setCurrentIndex(entryIndex);
    };

    const frame = requestAnimationFrame(selectEntryFromHash);
    window.addEventListener("hashchange", selectEntryFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", selectEntryFromHash);
    };
  }, []);

  useEffect(() => {
    const handleArrowKeys = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, select, textarea, [contenteditable='true']")
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateEntry(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateEntry(currentIndex + 1);
      }
    };

    window.addEventListener("keydown", handleArrowKeys);
    return () => window.removeEventListener("keydown", handleArrowKeys);
  }, [currentIndex, navigateEntry]);

  return (
    <div className="min-h-screen text-white">
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <section className="rounded-4xl border border-slate-700 bg-slate-950/85 p-6 sm:p-8 shadow-2xl shadow-cyan-500/10 ring-1 ring-slate-700/60">
          <PageHeader
            className="mb-6 sm:mb-8"
            eyebrow="Blog"
            title="Journal"
            description="Project notes, discoveries, and things I’ve learned along the way."
          />

          <div className="mx-auto max-w-4xl">
            <div style={{ perspective: 1600 }}>
              <div className="grid">
                <AnimatePresence
                  mode="sync"
                  initial={false}
                  custom={flipDirection}
                >
                  <JournalEntryCard
                    key={currentEntry.id}
                    entry={currentEntry}
                    index={currentIndex}
                    direction={flipDirection}
                  />
                </AnimatePresence>
              </div>
            </div>

            <nav
              aria-label="Journal page navigation"
              className="mt-5 flex items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={() => navigateEntry(currentIndex - 1)}
                disabled={currentIndex === 0}
                aria-label="Go to newer journal entry"
                aria-keyshortcuts="ArrowLeft"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft aria-hidden="true" size={16} />
              </button>
              <button
                type="button"
                onClick={() => navigateEntry(currentIndex + 1)}
                disabled={currentIndex === journalEntries.length - 1}
                aria-label="Go to older journal entry"
                aria-keyshortcuts="ArrowRight"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight aria-hidden="true" size={16} />
              </button>
            </nav>
          </div>

          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.5,
              delay: journalEntries.length * 0.08,
              ease: "easeOut",
            }}
            className="mt-8 sm:mt-10 rounded-[1.75rem] border border-slate-700 bg-linear-to-br from-slate-900/90 to-slate-950/90 p-6 sm:p-8 text-center transition hover:-translate-y-1 hover:border-cyan-400/40"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-800/50 text-2xl text-slate-200">
              <SiMedium />
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-white">
              Beyond the Journal
            </h3>

            <p className="mt-2.5 max-w-2xl mx-auto text-sm sm:text-base leading-6 sm:leading-7 text-slate-300">
              On Medium, I write about life and the moments in between.
            </p>

            <a
              href="https://medium.com/@kwqish"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Visit My Medium
            </a>
          </motion.div>
        </section>
      </main>
    </div>
  );
}