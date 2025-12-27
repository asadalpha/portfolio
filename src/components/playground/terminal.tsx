"use client";

import React, {
  useState,
  useRef,
  useEffect,
  FormEvent,
  KeyboardEvent,
} from "react";
import { callGeminiAPI } from "@/lib/gemini";
import { PORTFOLIO_DATA } from "@/lib/data";

type CommandHandler = (args: string[]) => Promise<string[]> | string[];

export function Terminal() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([
    "Initializing environment...",
    "Welcome visitor.",
    'Type "help" for commands.',
  ]);
  const [isProcessing, setIsProcessing] = useState(false);

  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // ------------------------------------------
  // COMMANDS
  // ------------------------------------------
  const commands: Record<string, CommandHandler> = {
    help: () => [
      "Available commands:",
      "  help      - List commands",
      "  about     - About the developer",
      "  stack     - Tech stack",
      "  contact   - Contact info",
      "  echo      - Print text",
      "  clear     - Clear terminal",
      "  ai <q>    - Ask AI",
    ],

    about: () => [
      "Hey Everyone, I am Software Developer who loves to create minimal and clean user interfaces.",
    ],

    stack: () => [
      "Frontend: React, Next.js, Tailwind CSS",
      "Backend: Node.js, Postgres, Go",
      "Other: TypeScript, REST, modern tooling",
    ],

    contact: () => ["Email: asadjawed.work@gmail.com"],

    echo: (args) => [args.join(" ") || ""],
    "?": () => commands.help([]),
  };

  // ------------------------------------------
  // STRICT COMMAND HANDLER
  // ------------------------------------------
  const runCommand = async (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    setOutput((prev) => [...prev, `$ ${trimmed}`]);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (cmd === "clear" || cmd === "cls") {
      setOutput(["Console cleared."]);
      return;
    }

    setIsProcessing(true);

    try {
      if (cmd === "ai") {
        const query = args.join(" ");

        if (!query) {
          setOutput((prev) => [
            ...prev,
            'Usage: ai <question>. Example: ai what is the developer best at?',
          ]);
          return;
        }

        const ctx = `
          You are a CLI assistant inside a developer portfolio.
          Use ONLY short CLI-style answers.
          Only answer questions related to the developer or simple logic/math.
          If unrelated, respond EXACTLY: "Out of Scope"
          Portfolio data: ${JSON.stringify(PORTFOLIO_DATA)}
        `;

        const result = await callGeminiAPI(query, ctx);
        const lines = result.split("\n").filter((l: string) => l.trim());

        setOutput((prev) => [...prev, ...lines]);
        return;
      }

      if (commands[cmd]) {
        const res = await Promise.resolve(commands[cmd](args));
        setOutput((prev) => [...prev, ...res]);
        return;
      }

      setOutput((prev) => [...prev, `Error: command not found: ${cmd}`]);
    } catch {
      setOutput((prev) => [...prev, "Error: AI subsystem offline."]);
    } finally {
      setIsProcessing(false);

      const selection = window.getSelection();
      if (!selection || !selection.toString()) {
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    }
  };

  // ------------------------------------------
  // SUBMIT
  // ------------------------------------------
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const current = input;
    setInput("");

    setHistory((prev) => [...prev, current]);
    setHistoryIndex(-1);

    await runCommand(current);

    const selection = window.getSelection();
    if (!selection || !selection.toString()) {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  // ------------------------------------------
  // HISTORY (UP & DOWN)
  // ------------------------------------------
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!history.length) return;

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHistoryIndex((prev) => {
        const next = prev === -1 ? history.length - 1 : Math.max(prev - 1, 0);
        setInput(history[next] || "");
        return next;
      });
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHistoryIndex((prev) => {
        if (prev === -1) return -1;

        const next = prev + 1;
        if (next >= history.length) {
          setInput("");
          return -1;
        }

        setInput(history[next] || "");
        return next;
      });
    }

    const selection = window.getSelection();
    if (!selection || !selection.toString()) {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  // ------------------------------------------
  // AUTOSCROLL
  // ------------------------------------------
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output, isProcessing]);

  // ------------------------------------------
  // UI
  // ------------------------------------------
  return (
    <div className="w-full max-w-3xl mx-auto mt-12 animate-slide-up">
      <div className="rounded-xl overflow-hidden border border-neutral-200/60 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-lg shadow-xl">

        {/* Top Bar */}
        <div className="bg-neutral-100/40 dark:bg-neutral-800/40 px-4 py-3 border-b border-neutral-200/60 dark:border-neutral-800 flex items-center gap-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="ml-3 text-xs text-neutral-500 font-mono tracking-tight">
            terminal ✦
          </div>
        </div>

        {/* Terminal Body */}
        <div
          className="p-6 h-[500px] overflow-y-auto font-mono text-sm text-neutral-700 dark:text-neutral-300 select-text"
        >
          <div className="space-y-2">
            {output.map((line, i) => (
              <div key={i} className="leading-relaxed whitespace-pre-wrap">
                {line.startsWith("$ ") ? (
                  <span className="text-neutral-500 mr-2">$</span>
                ) : (
                  <span className="text-neutral-600/40 mr-2">›</span>
                )}

                <span
                  className={
                    line.startsWith("$")
                      ? "text-blue-600 dark:text-blue-400"
                      : ""
                  }
                >
                  {line.replace(/^\$ /, "")}
                </span>
              </div>
            ))}

            {isProcessing && (
              <div className="mt-2 flex items-center gap-3 text-xs text-neutral-400 font-mono">
                <span className="animate-pulse">[ ᗒ ᗣ ᗕ ]</span>
                <span className="uppercase tracking-[0.2em] text-[0.6rem]">
                  processing
                </span>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-4">
            <span className="text-neutral-500">$</span>

            <input
              ref={inputRef}
              onBlur={(e) => {
                const sel = window.getSelection();
                if (sel && sel.toString()) return;
                inputRef.current?.focus();
              }}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-600 font-mono"
              spellCheck="false"
              autoComplete="off"
              autoFocus
              placeholder='Type "help"'
              disabled={isProcessing}
            />

            {!isProcessing && (
              <span className="w-2 h-4 bg-neutral-400/70 dark:bg-neutral-500/70 animate-pulse rounded-sm" />
            )}
          </form>

          <div ref={endRef} />
        </div>
      </div>

      <p className="text-center mt-6 text-neutral-400 text-sm font-mono">
        Playground Terminal
      </p>
    </div>
  );
}
