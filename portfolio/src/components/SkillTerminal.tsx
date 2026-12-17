"use client";

import { useState, useRef, useEffect } from "react";
import { Layers, Terminal } from "lucide-react";

interface SkillTerminalProps {
  themeColor: string;
}

const SKILLS_DATA = [
  {
    category: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "Bash", "HTML / CSS"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Redux Toolkit", "Zustand", "Tailwind CSS", "Three.js / WebGL"],
  },
  {
    category: "Backend & Data",
    items: ["Django REST", "Node.js", "Express.js", "PostgreSQL", "Redis", "Prisma ORM", "PaddleOCR"],
  },
  {
    category: "Cloud & Security",
    items: ["AWS", "Docker", "GitHub Actions", "JWT / OAuth / RBAC", "Razorpay & Cashfree", "Postman"],
  },
];

const QUICK_COMMANDS = ["skills", "projects", "experience", "contact", "clear"] as const;

export default function SkillTerminal({ themeColor }: SkillTerminalProps) {
  const [mode, setMode] = useState<"visual" | "cli">("visual");
  const [input, setInput] = useState("");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [history, setHistory] = useState<Array<{ command: string; output: string }>>([
    {
      command: "help",
      output: "Tap a quick command below or type 'skills', 'projects', 'experience', 'contact', 'clear'.",
    },
  ]);

  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      return;
    }

    let response = "";
    switch (trimmed) {
      case "help":
        response = "Commands: skills, projects, experience, contact, clear";
        break;
      case "skills":
        response =
          "Languages: Java, Python, JavaScript, TypeScript, SQL, Bash\nFrontend: React.js, Next.js, Redux Toolkit, Zustand, Tailwind CSS\nBackend & Data: Django REST, Node.js, Express, PostgreSQL, Redis, Prisma, PaddleOCR\nCloud & Security: AWS, Docker, GitHub Actions, JWT, RBAC, Razorpay, Cashfree";
        break;
      case "projects":
        response =
          "1. BrainStack.AI — Hybrid OCR (PyMuPDF + PaddleOCR) + 4-tier AI failover (Live)\n2. FluxEdit — Open-source in-browser AST visual editor (npm: flux-edit)\n3. Gaming E-Commerce — Marketplace with 13-table PostgreSQL schema & AI assistant (Live)\n4. Zrooth-Jobs — 45+ page recruitment platform with WebRTC & Docker/AWS CI/CD (Hosting paused)";
        break;
      case "experience":
        response =
          "Lawcrust Global Consulting — Software Engineer Intern (Jan 2026 — Jul 2026, Mumbai)\n30+ REST APIs, Python 60+ field evaluation engine (-42% latency), Razorpay/Cashfree, 85%+ test coverage, led 4-member Zrooth-Jobs team.";
        break;
      case "contact":
        response =
          "Email: dineshrajan2112@gmail.com | GitHub: github.com/Dinesh2112 | LinkedIn: linkedin.com/in/dinesh-rajan-734343248/";
        break;
      default:
        response = `Unknown command '${trimmed}'. Try: skills, projects, experience, contact, clear.`;
    }

    setHistory((prev) => [...prev, { command: trimmed, output: response }]);
  };

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="w-full rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-surface)] overflow-hidden shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-8 py-5 border-b border-[var(--hairline)] bg-[var(--bg-raised)]/40">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
            Engineering Matrix
          </h3>
          <p className="text-sm text-[var(--ink-secondary)] mt-1">
            Inspect core stack layers or run interactive system queries.
          </p>
        </div>

        <div
          className="inline-flex self-start sm:self-auto p-1 rounded-xl border border-[var(--hairline)] bg-[var(--bg-ground)]"
          role="tablist"
          aria-label="Matrix view mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "visual"}
            onClick={() => setMode("visual")}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              mode === "visual"
                ? "bg-[var(--bg-raised)] text-[var(--ink-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]"
            }`}
          >
            <Layers className="w-4 h-4" strokeWidth={1.5} />
            Matrix
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cli"}
            onClick={() => {
              setMode("cli");
              setTimeout(() => inputRef.current?.focus(), 40);
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              mode === "cli"
                ? "bg-[var(--bg-raised)] text-[var(--ink-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]"
            }`}
          >
            <Terminal className="w-4 h-4" strokeWidth={1.5} />
            Console
          </button>
        </div>
      </div>

      {/* Mode Content */}
      {mode === "visual" ? (
        <div className="divide-y divide-[var(--hairline)]">
          {SKILLS_DATA.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 px-5 sm:px-8 py-5 items-start md:items-center"
            >
              <div className="md:col-span-3">
                <span
                  className="font-mono text-xs sm:text-sm font-medium"
                  style={{ color: themeColor }}
                >
                  {group.category}
                </span>
              </div>
              <div className="md:col-span-9 flex flex-wrap gap-2.5">
                {group.items.map((item) => {
                  const isHovered = hoveredSkill === item;
                  return (
                    <span
                      key={item}
                      onMouseEnter={() => setHoveredSkill(item)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-[border-color,background-color,color] duration-150 cursor-default"
                      style={{
                        borderColor: isHovered ? themeColor : "var(--hairline)",
                        backgroundColor: isHovered ? "var(--theme-accent-soft)" : "var(--bg-raised)",
                        color: isHovered ? "#ffffff" : "var(--ink-primary)",
                      }}
                    >
                      {item}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-5 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[var(--ink-muted)] mr-1">Run:</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => handleCommand(cmd)}
                className="px-2.5 py-1 rounded-md border border-[var(--hairline)] bg-[var(--bg-raised)] font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          <div
            ref={scrollBoxRef}
            onClick={() => inputRef.current?.focus()}
            className="bg-[var(--bg-ground)] font-mono text-xs sm:text-sm border border-[var(--hairline)] rounded-xl p-4 sm:p-5 h-72 overflow-y-auto space-y-4 cursor-text"
          >
            {history.map((h, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center gap-2 text-[var(--ink-muted)]">
                  <span style={{ color: themeColor }}>dinesh@dev:~$</span>
                  <span className="text-[var(--ink-primary)] font-medium">{h.command}</span>
                </div>
                <div className="text-[var(--ink-secondary)] whitespace-pre-wrap pl-3 border-l border-[var(--hairline-strong)] leading-relaxed">
                  {h.output}
                </div>
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (input.trim()) {
                  handleCommand(input);
                  setInput("");
                }
              }}
              className="flex items-center gap-2 pt-1"
            >
              <span style={{ color: themeColor }}>dinesh@dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type command..."
                aria-label="Terminal command input"
                className="bg-transparent border-none text-[var(--ink-primary)] focus:outline-none flex-1 font-mono text-xs sm:text-sm"
              />
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
