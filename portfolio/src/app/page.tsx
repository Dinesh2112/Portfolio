"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Maximize2, Package, ServerOff, Sparkles } from "lucide-react";
import SmoothTab from "@/components/SmoothTab";
import ThemeDock, { themes, Theme } from "@/components/ThemeDock";
import ProjectModal, { ProjectData } from "@/components/ProjectModal";
import SkillTerminal from "@/components/SkillTerminal";
import MouseEffectCard from "@/components/MouseEffectCard";
import FluxEditSandbox from "@/components/FluxEditSandbox";
import ZroothArchitectureFigure from "@/components/hairline/ZroothArchitectureFigure";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const MetaballBackground = dynamic(() => import("@/components/MetaballBackground"), { ssr: false });
const Preloader = dynamic(() => import("@/components/Preloader"), { ssr: false });
const SplitTextReveal = dynamic(() => import("@/components/SplitTextReveal"), { ssr: false });
const InfiniteMarquee = dynamic(() => import("@/components/InfiniteMarquee"), { ssr: false });

const NAV_TABS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "terminal", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const FILTER_TABS = [
  { id: "all", label: "All Works" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI Engine" },
  { id: "tools", label: "Tools" },
];

const PROJECTS: ProjectData[] = [
  {
    id: "brainstack",
    title: "BrainStack.AI",
    role: "Hybrid OCR & AI Microservice",
    domainLabel: "brain-stack-lurb.vercel.app",
    desc: "Full-stack assessment platform paired with a containerized Python FastAPI AI microservice (PyMuPDF + PaddleOCR ONNX). Engineered a 4-tier AI failover cascade across Gemini, OpenAI GPT, Groq Llama, and an offline Wikipedia RAG + FastEmbed NLP engine, with PostgreSQL SHA-256 caching cutting API calls by 68% and response latency from 3.2s to 180ms.",
    tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "PaddleOCR"],
    live: "https://brain-stack-lurb.vercel.app/",
    github: "https://github.com/Dinesh2112/Brain-Stack/tree/main",
    image: "/projects/brainstack-live.png",
    kind: "screenshot",
    details: {
      overview:
        "BrainStack.AI combines Next.js, Express, PostgreSQL, and a containerized Python FastAPI microservice to extract text from URLs, DOCX files, and scanned PDFs via PyMuPDF + PaddleOCR (ONNX) with Zod validation.",
      architecture: [
        "4-tier automated AI failover cascade: Gemini -> OpenAI GPT -> Groq Llama -> offline local NLP (Wikipedia RAG + FastEmbed BAAI/bge-small-en-v1.5 + TF-IDF).",
        "SHA-256 content-addressed caching in PostgreSQL alongside JWT auth middleware and rate limiting.",
        "Cut external LLM API calls by 68% and reduced cached response latency from 3.2s to 180ms.",
      ],
      features: [
        "Multi-source MCQ generation from URLs, scanned PDFs, DOCX, and topics.",
        "Semantically calibrated distractors even when upstream LLMs fail.",
        "Resilient full-stack architecture with real-time analytics.",
      ],
    },
  },
  {
    id: "fluxedit",
    title: "FluxEdit",
    role: "npm: flux-edit · AST Visual Editor",
    domainLabel: "flux-edit.vercel.app",
    desc: "Open-source in-browser visual AST editor published on npm (flux-edit) using TypeScript, React.js, and Babel AST transformations. Enables live browser-to-disk source code synchronization with 0 KB production bundle overhead, inline JSX editing, live Tailwind CSS class reconciliation, and pointer-based reordering.",
    tech: ["TypeScript", "React.js", "Babel AST", "Vite Plugin", "Tailwind CSS"],
    live: "https://flux-edit.vercel.app/",
    npmUrl: "https://www.npmjs.com/package/flux-edit",
    github: "https://github.com/Dinesh2112/flux-edit",
    image: "/projects/fluxedit-live.png",
    kind: "sandbox",
    details: {
      overview:
        "FluxEdit is a published open-source npm library enabling live visual editing of React + Vite applications directly in the browser while syncing changes back to local JSX source files on disk.",
      architecture: [
        "Babel AST traversal and transformation pipeline for deterministic JSX code edits with 0 KB production bundle overhead.",
        "Vite dev plugin bridge synchronizing browser mutations directly to source files on disk.",
        "Validated by an automated 27/27 unit test suite across ESM and CJS builds.",
      ],
      features: [
        "Inline text editing with automatic JSX escaping.",
        "Live Tailwind CSS class reconciliation without duplicating conflicting utilities.",
        "Pointer-based component reordering directly inside the rendered UI.",
      ],
    },
  },
  {
    id: "gaming",
    title: "Gaming E-Commerce",
    role: "Full-Stack Marketplace",
    domainLabel: "gamming-ecommerce.vercel.app",
    desc: "Full-stack hardware marketplace and order management platform built with React, Redux Toolkit, Node.js, Express, PostgreSQL, and Supabase. Features JWT auth, RBAC, 30+ filterable product attributes, Razorpay checkout, 13 normalized ACID relational tables, and a live inventory-grounded AI assistant.",
    tech: ["React", "Redux Toolkit", "Node.js", "PostgreSQL", "Razorpay"],
    live: "https://gamming-ecommerce.vercel.app/",
    github: "",
    image: "/projects/gaming-live.png",
    kind: "screenshot",
    details: {
      overview:
        "Gaming E-Commerce is a full-stack storefront and order management system engineered for hardware discovery, ACID-compliant ordering, and AI-guided specification matching.",
      architecture: [
        "13 normalized relational database tables in PostgreSQL / Supabase with ACID transaction guarantees.",
        "JWT authentication, Role-Based Access Control (RBAC), and Razorpay payment integration.",
        "Context-aware AI assistant grounded directly in live database inventory.",
      ],
      features: [
        "30+ filterable hardware attributes across GPUs, monitors, and peripherals.",
        "Redux Toolkit cart & order state management.",
        "Real-time inventory-grounded AI customer product recommendations.",
      ],
    },
  },
  {
    id: "zrooth",
    title: "Zrooth-Jobs",
    role: "Microservice Recruitment Platform",
    domainLabel: "architecture · 45+ pages · 30+ APIs",
    desc: "Led a 4-member team delivering a microservice recruitment platform featuring 45+ React.js and TypeScript pages, concurrent WebRTC video interviews, real-time chat, automated resume parsing, custom email-primary JWT auth across 30+ endpoints, containerized with Docker and GitHub Actions CI/CD on AWS.",
    tech: ["React.js", "TypeScript", "PostgreSQL", "WebRTC", "Docker / AWS"],
    live: "",
    github: "",
    kind: "hairline",
    statusNote:
      "Cloud hosting is currently paused due to AWS billing. Explore the interactive microservice topology and architecture breakdown below.",
    details: {
      overview:
        "Zrooth-Jobs is a full-scale recruitment platform spanning 45+ React.js and TypeScript pages, real-time chat, automated resume parsing, and concurrent WebRTC interviews.",
      architecture: [
        "Decoupled microservice architecture containerized with Docker and deployed via GitHub Actions CI/CD pipelines on AWS.",
        "Custom WebRTC signaling server for concurrent peer-to-peer video interview rooms.",
        "PostgreSQL persistence with email-primary JWT authentication and audit logging across 30+ API endpoints.",
      ],
      features: [
        "45+ React.js & TypeScript pages across candidate, recruiter, and admin roles.",
        "Real-time chat, automated resume parsing, and live WebRTC interviews.",
        "System-wide audit trail and role-scoped authorization.",
      ],
    },
  },
];

export default function Home() {
  const [activeNavTab, setActiveNavTab] = useState("work");
  const [activeFilterTab, setActiveFilterTab] = useState("all");
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0]);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [fluxSandboxOpen, setFluxSandboxOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavTab(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );

    const sections = NAV_TABS.map((tab) => document.getElementById(tab.id)).filter(Boolean);
    sections.forEach((s) => s && observer.observe(s));

    return () => {
      sections.forEach((s) => s && observer.unobserve(s));
    };
  }, []);

  const filteredProjects =
    activeFilterTab === "all"
      ? PROJECTS
      : PROJECTS.filter(
          (p) =>
            (activeFilterTab === "fullstack" &&
              (p.id === "zrooth" || p.id === "gaming")) ||
            (activeFilterTab === "ai" && p.id === "brainstack") ||
            (activeFilterTab === "tools" && p.id === "fluxedit")
        );

  const handleNavChange = (id: string) => {
    setActiveNavTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Preloader />
      <CustomCursor />
      <MetaballBackground themeColor={currentTheme.color} />

      <ThemeDock currentTheme={currentTheme} onSelectTheme={setCurrentTheme} />

      <ProjectModal
        key={selectedProject?.id ?? "closed"}
        project={selectedProject}
        themeColor={currentTheme.color}
        onClose={() => setSelectedProject(null)}
      />

      <div className="fixed top-4 sm:top-8 inset-x-0 z-50 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto max-w-full">
          <SmoothTab
            tabs={NAV_TABS}
            activeTab={activeNavTab}
            onChange={handleNavChange}
            activeColor={currentTheme.color}
            layoutGroupId="main-nav-pill"
          />
        </div>
      </div>

      <main className="relative w-full min-h-screen text-white font-sans z-10 selection:bg-black selection:text-white">
        {/* HERO SECTION */}
        <section className="min-h-[100dvh] flex flex-col justify-between px-4 sm:px-8 md:px-16 pt-24 sm:pt-32 pb-10 sm:pb-12 relative w-full">
          <div className="flex flex-col items-start w-full">
            <h1 className="text-[14vw] sm:text-[clamp(3.8rem,13vw,13.5rem)] font-black tracking-tighter leading-[0.84] uppercase text-white pb-2 sm:pb-4 border-b-[4px] sm:border-b-[0.9vw] border-white z-10 w-full">
              Dinesh
            </h1>

            <h1 className="text-[14vw] sm:text-[clamp(3.8rem,13vw,13.5rem)] font-black tracking-tighter leading-[0.84] uppercase text-white pb-2 sm:pb-4 border-b-[4px] sm:border-b-[0.9vw] border-white z-10 w-full mt-4 sm:mt-6">
              Rajan
            </h1>

            <div className="flex flex-col md:flex-row md:items-end gap-5 md:gap-16 w-full z-10 mt-4 sm:mt-6">
              <h1 className="text-[14vw] sm:text-[clamp(3.8rem,13vw,13.5rem)] font-black tracking-tighter leading-[0.84] uppercase text-white pb-2 sm:pb-4 border-b-[4px] sm:border-b-[0.9vw] border-white shrink-0 w-full md:w-auto">
                Pandian
              </h1>
              <div className="pb-2 sm:pb-4">
                <p className="font-bold text-base sm:text-lg md:text-2xl leading-snug uppercase tracking-tight text-white max-w-sm">
                  FULL-STACK ENGINEER
                  <br />
                  MUMBAI, INDIA
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end w-full z-10 pointer-events-auto mt-8">
            <div className="flex items-center gap-3 text-sm sm:text-base md:text-xl font-bold uppercase tracking-wider">
              <a
                href="#work"
                className="bg-black/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-colors shadow-2xl"
              >
                Work
              </a>
              <span className="text-white/40">/</span>
              <a
                href="#about"
                className="bg-black/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-colors shadow-2xl"
              >
                About
              </a>
            </div>

            <motion.a
              href="#work"
              aria-label="Scroll to selected works"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="cursor-pointer border-2 border-white rounded-full p-3 sm:p-4 md:p-6 hover:bg-white hover:text-black transition-colors group shadow-2xl bg-black/80 backdrop-blur-md text-white"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </motion.a>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="work" className="px-4 sm:px-8 md:px-16 lg:px-24 py-24 sm:py-36 md:py-44">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-16 sm:mb-24 border-b-4 border-white pb-8">
            <SplitTextReveal
              text="SELECTED WORKS"
              className="text-4xl sm:text-6xl md:text-[7.5vw] font-black tracking-tighter uppercase leading-none"
            />

            <div className="pointer-events-auto max-w-full min-w-0">
              <SmoothTab
                tabs={FILTER_TABS}
                activeTab={activeFilterTab}
                onChange={setActiveFilterTab}
                activeColor={currentTheme.color}
                layoutGroupId="project-filter-pill"
              />
            </div>
          </div>

          <motion.div layout className="flex flex-col gap-28 sm:gap-40 md:gap-48">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center group"
                >
                  {/* High-Contrast Light Studio Showcase Mat so Dark Project UIs POP against Black Metaballs */}
                  <div className="lg:col-span-7 w-full pointer-events-auto relative">
                    <div
                      className="rounded-3xl bg-[#eef1f6] p-3.5 sm:p-5 md:p-6 shadow-[0_28px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/90 transition-transform duration-300 ease-out group-hover:-translate-y-1"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)",
                        backgroundSize: "18px 18px",
                      }}
                    >
                      {/* Clean Studio Mat Header Strip */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 px-1 text-[#0f172a]">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="font-mono text-xs font-bold px-2 py-0.5 rounded-md text-white"
                            style={{ backgroundColor: currentTheme.color }}
                          >
                            0{idx + 1}
                          </span>
                          <span className="font-mono text-xs font-semibold text-slate-600 truncate">
                            {project.domainLabel ?? project.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {project.kind === "sandbox" && (
                            <button
                              type="button"
                              onClick={() => setFluxSandboxOpen((prev) => !prev)}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3" strokeWidth={1.75} />
                              {fluxSandboxOpen ? "Live Screenshot" : "Try AST Sandbox"}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-300 text-slate-900 text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
                          >
                            <Maximize2 className="w-3 h-3" strokeWidth={1.75} />
                            Inspect
                          </button>
                        </div>
                      </div>

                      {/* Inner Dark Product Frame */}
                      <div className="relative rounded-xl sm:rounded-2xl bg-[#090b10] overflow-hidden shadow-[0_18px_40px_rgba(15,23,42,0.38)] ring-1 ring-black/20">
                        {project.kind === "screenshot" && project.image && (
                          <div
                            onClick={() => setSelectedProject(project)}
                            className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer group/canvas"
                          >
                            <img
                              src={project.image}
                              alt={`${project.title} live application interface`}
                              loading="lazy"
                              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/canvas:scale-[1.025]"
                            />
                          </div>
                        )}

                        {project.kind === "sandbox" && (
                          fluxSandboxOpen ? (
                            <div className="w-full min-h-[340px] sm:min-h-[410px]">
                              <FluxEditSandbox themeColor={currentTheme.color} />
                            </div>
                          ) : (
                            <div
                              onClick={() => setSelectedProject(project)}
                              className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer group/canvas"
                            >
                              <img
                                src={project.image}
                                alt={`${project.title} live visual AST editor interface`}
                                loading="lazy"
                                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/canvas:scale-[1.025]"
                              />
                            </div>
                          )
                        )}

                        {project.kind === "hairline" && (
                          <div className="w-full min-h-[340px] sm:min-h-[410px]">
                            <ZroothArchitectureFigure />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Project Copy & Action Links */}
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <h3 className="text-[clamp(2.2rem,5vw,4.75rem)] font-black uppercase tracking-tighter mb-3 sm:mb-4 leading-none break-words">
                      {project.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2.5 mb-6 sm:mb-8">
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-sm sm:text-base font-bold text-white">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: currentTheme.color }}
                        />
                        {project.role}
                      </span>
                      {project.statusNote && (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/80 border border-amber-400/35 text-xs font-mono text-amber-300">
                          <ServerOff className="w-3.5 h-3.5" strokeWidth={1.6} />
                          Hosting Paused
                        </span>
                      )}
                    </div>

                    <p className="text-base sm:text-xl font-medium leading-snug mb-8 sm:mb-10 text-white bg-black/45 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12">
                      {project.tech.map((t) => (
                        <motion.span
                          key={t}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="px-4 sm:px-5 py-2 bg-black/65 backdrop-blur-md border border-white/25 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest text-white shadow-lg pointer-events-auto cursor-default"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-black text-xs sm:text-sm uppercase tracking-widest text-white bg-black border-2 border-white hover:bg-white hover:text-black transition-colors pointer-events-auto cursor-pointer"
                      >
                        <Layers className="w-4 h-4" strokeWidth={1.75} />
                        {project.live ? "Inspect Details" : "Inspect Architecture"}
                      </motion.button>

                      {project.live && (
                        <motion.a
                          whileHover={{ x: 3 }}
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-lg sm:text-xl font-black border-b-2 sm:border-b-4 border-white text-white hover:opacity-80 transition-opacity pointer-events-auto cursor-pointer uppercase tracking-widest"
                        >
                          Live Site
                          <ArrowUpRight className="w-5 h-5" strokeWidth={2.2} />
                        </motion.a>
                      )}

                      {project.npmUrl && (
                        <motion.a
                          whileHover={{ x: 3 }}
                          href={project.npmUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/65 border border-white/25 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                        >
                          <Package className="w-4 h-4" strokeWidth={1.6} />
                          npm
                        </motion.a>
                      )}

                      {project.github && (
                        <motion.a
                          whileHover={{ x: 3 }}
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/65 border border-white/25 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                        >
                          <Code2 className="w-4 h-4" strokeWidth={1.6} />
                          GitHub
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="px-4 sm:px-8 md:px-16 py-24 sm:py-36 md:py-44 bg-[#050505] text-white">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-14 sm:mb-24 border-b-4 border-white pb-8">
            <SplitTextReveal
              text="EXPERIENCE"
              className="text-4xl sm:text-6xl md:text-[7.5vw] font-black tracking-tighter uppercase leading-none"
            />
            <span className="text-gray-400 font-bold text-base sm:text-xl uppercase tracking-widest">
              Jan 2026 — Jul 2026
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase mb-3 leading-none">
                  Lawcrust Global
                  <br />
                  Consulting
                </h3>
                <p className="text-xl sm:text-2xl font-bold italic font-serif text-gray-300">
                  Software Engineer Intern — Team Lead
                </p>
              </div>

              <div className="rounded-2xl border-2 border-white/15 bg-[#0b0d12] overflow-hidden shadow-2xl">
                <img
                  src="/projects/fundmycase-live.png"
                  alt="FundMyCase live platform developed at Lawcrust Global Consulting"
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover object-top"
                />
              </div>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://fundmycase.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border-b-2 sm:border-b-4 pb-2 uppercase font-black tracking-widest text-lg sm:text-xl transition-colors cursor-pointer pointer-events-auto"
                style={{ color: currentTheme.color, borderColor: currentTheme.color }}
              >
                View Live Site
                <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
              </motion.a>
            </div>

            <div className="lg:col-span-7">
              <ul className="space-y-8 sm:space-y-10 text-lg sm:text-2xl font-medium leading-snug">
                <li
                  className="p-6 sm:p-8 border-l-4 bg-white/5 backdrop-blur-md rounded-r-2xl"
                  style={{ borderColor: currentTheme.color }}
                >
                  <span
                    className="font-black block mb-2 sm:mb-3 uppercase tracking-tighter"
                    style={{ color: currentTheme.color }}
                  >
                    Microservices &amp; REST APIs
                  </span>
                  Built and maintained 30+ RESTful APIs and microservice components using Django REST Framework and Express.js across two production platforms.
                </li>
                <li
                  className="p-6 sm:p-8 border-l-4 bg-white/5 backdrop-blur-md rounded-r-2xl"
                  style={{ borderColor: currentTheme.color }}
                >
                  <span
                    className="font-black block mb-2 sm:mb-3 uppercase tracking-tighter"
                    style={{ color: currentTheme.color }}
                  >
                    Algorithmic Evaluation &amp; Caching
                  </span>
                  Engineered a configurable Python evaluation engine processing 60+ financial data fields against dynamic matrices; tuned PostgreSQL indexes and Redis caching to cut query latency by 42% and database load by 60%.
                </li>
                <li
                  className="p-6 sm:p-8 border-l-4 bg-white/5 backdrop-blur-md rounded-r-2xl"
                  style={{ borderColor: currentTheme.color }}
                >
                  <span
                    className="font-black block mb-2 sm:mb-3 uppercase tracking-tighter"
                    style={{ color: currentTheme.color }}
                  >
                    Payments, RBAC &amp; Quality
                  </span>
                  Integrated Razorpay and Cashfree webhooks with JWT, OTP auth, and RBAC across 4 account roles, backed by 85%+ test coverage reducing regression defects by 35%.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* INTERACTIVE DEVELOPER CLI & SKILLS MATRIX */}
        <section id="terminal" className="px-4 sm:px-8 md:px-16 lg:px-24 py-24 sm:py-36">
          <SkillTerminal themeColor={currentTheme.color} />
        </section>

        {/* SKILLS INFINITE MARQUEE */}
        <section className="py-20 sm:py-32 text-white relative z-10 bg-black">
          <InfiniteMarquee
            text="TYPESCRIPT PYTHON REACT NEXT.JS DJANGO POSTGRESQL REDIS DOCKER AWS BABEL AST"
            themeColor={currentTheme.color}
          />
        </section>

        {/* ABOUT & EDUCATION SECTION */}
        <section id="about" className="px-4 sm:px-8 md:px-16 py-24 sm:py-36 md:py-44 bg-[#050505] text-white border-t-4 border-white">
          <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-16 sm:mb-24 border-b-4 border-white pb-8">
            <SplitTextReveal
              text="EDUCATION"
              className="text-4xl sm:text-6xl md:text-[7.5vw] font-black tracking-tighter uppercase leading-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-24">
            <div>
              <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-3">
                Master of Computer Applications
              </h3>
              <p className="text-xl sm:text-2xl font-bold italic font-serif mb-12 sm:mb-16 text-gray-300">
                SIES College of Management Studies (2024 — 2026 · CGPA 8.19)
              </p>

              <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-3">
                B.Sc. Computer Science
              </h3>
              <p className="text-xl sm:text-2xl font-bold italic font-serif text-gray-300">
                SIES College of Arts, Science and Commerce (2021 — 2024 · CGPA 8.24)
              </p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter mb-8 sm:mb-12">
                Certifications &amp; Badges
              </h3>
              <ul className="space-y-8 sm:space-y-12 text-xl sm:text-3xl font-medium">
                <li>
                  <motion.a
                    whileHover={{ x: 8 }}
                    href="https://www.skills.google/public_profiles/19f8df9d-5ee3-4637-8b37-0d1696475eab/badges/5245377"
                    target="_blank"
                    rel="noreferrer"
                    className="border-b-2 sm:border-b-4 pb-2 transition-colors cursor-pointer pointer-events-auto inline-flex items-center gap-2"
                    style={{ color: currentTheme.color, borderColor: currentTheme.color }}
                  >
                    Google Foundational Cloud Developer
                    <ArrowUpRight className="w-6 h-6" strokeWidth={2} />
                  </motion.a>
                </li>
                <li>
                  <span className="border-b-2 sm:border-b-4 border-white pb-2">
                    Postman API Fundamentals Expert
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT FOOTER */}
        <footer
          id="contact"
          className="px-4 sm:px-8 md:px-16 py-24 sm:py-36 md:py-44 flex flex-col items-center justify-center transition-colors duration-500"
          style={{ backgroundColor: currentTheme.color }}
        >
          <SplitTextReveal
            text="LET'S TALK"
            className="text-[12vw] font-black uppercase tracking-tighter text-white border-b-4 sm:border-b-8 border-white pb-8 mb-16 sm:mb-24"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 w-full max-w-6xl justify-items-center pb-14 sm:pb-0">
            <MouseEffectCard
              title="Email"
              subtitle="Drop me a line"
              topText="Contact"
              topSubtext="Let's build something"
              primaryCtaText="Send Email"
              primaryCtaUrl="mailto:dineshrajan2112@gmail.com"
              secondaryCtaText=""
              footerText="Available for work"
            />
            <MouseEffectCard
              title="GitHub"
              subtitle="Explore open source code"
              topText="Code"
              topSubtext="Repositories"
              primaryCtaText="View GitHub"
              primaryCtaUrl="https://github.com/Dinesh2112"
              secondaryCtaText=""
              footerText="Active contributor"
            />
            <MouseEffectCard
              title="LinkedIn"
              subtitle="Connect professionally"
              topText="Network"
              topSubtext="Experience"
              primaryCtaText="View Profile"
              primaryCtaUrl="https://www.linkedin.com/in/dinesh-rajan-734343248/"
              secondaryCtaText=""
              footerText="Let's connect"
            />
          </div>
        </footer>

        {/* BACK TO TOP BUTTON */}
        <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 pointer-events-auto">
          <button
            type="button"
            className="back-to-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            <svg className="svgIcon" viewBox="0 0 384 512">
              <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
            </svg>
          </button>
        </div>
      </main>
    </>
  );
}
