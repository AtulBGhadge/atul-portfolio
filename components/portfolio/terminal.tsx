"use client"

import { useState, useRef, useEffect } from "react"
import { Terminal as TerminalIcon } from "lucide-react"

interface CommandOutput {
  command: string
  output: string[]
  isError?: boolean
}

const commands: Record<string, string[]> = {
  whoami: [
    "┌──────────────────────────────────────────────────────────┐",
    "│  Name: Atul Bharat Ghadge                                │",
    "│  Role: Computer Engineering Graduate                     │",
    "│  Focus: Python Development & Data Analysis               │",
    "│                                                          │",
    "│  A passionate developer with a B.Tech in Computer        │",
    "│  Engineering, specializing in Python-based solutions     │",
    "│  and data-driven applications. Eager to solve real-      │",
    "│  world problems through technology.                      │",
    "└──────────────────────────────────────────────────────────┘",
  ],
  skills: [
    "┌─────────────────────────────────────────┐",
    "│  TECHNICAL SKILLS                       │",
    "├─────────────────────────────────────────┤",
    "│  Languages    : Python, Java, C/C++    │",
    "│  Data & ML    : SQL, Data Analysis, ML │",
    "│  Tools        : Excel, HTML/CSS, N8N   │",
    "│  Concepts     : DSA, DBMS              │",
    "│  Other        : Microsoft 365, AI Tools│",
    "└─────────────────────────────────────────┘",
  ],
  projects: [
    "┌───────────────────────────────────────────────────────────────────┐",
    "│  PROJECTS                                                        │",
    "├───────────────────────────────────────────────────────────────────┤",
    "│  1. Spill Shield                                                 │",
    "│     > AI-powered oil spill detection using satellite imagery     │",
    "│                                                                  │",
    "│  2. Dubai Property Price Prediction                              │",
    "│     > ML model predicting real estate prices with data analysis  │",
    "│                                                                  │",
    "│  3. Resume Scanner                                               │",
    "│     > Automated resume parsing using NLP techniques              │",
    "└───────────────────────────────────────────────────────────────────┘",
  ],
  contact: [
    "┌────────────────────────────────────────────────────────────┐",
    "│  CONTACT INFORMATION                                      │",
    "├────────────────────────────────────────────────────────────┤",
    "│  Email    : atulghadge2019@gmail.com                      │",
    "│  LinkedIn : linkedin.com/in/atul-ghadge                   │",
    "│  GitHub   : github.com/AtulBGhadge                        │",
    "│  Location : Nashik, India                                 │",
    "└────────────────────────────────────────────────────────────┘",
  ],
  help: [
    "┌────────────────────────────────────────────────────────┐",
    "│  AVAILABLE COMMANDS                                   │",
    "├────────────────────────────────────────────────────────┤",
    "│  whoami    - Display my name and bio                  │",
    "│  skills    - List my technical skills                 │",
    "│  projects  - Show my project portfolio                │",
    "│  contact   - Get my contact information               │",
    "│  help      - Show this help message                   │",
    "│  clear     - Clear the terminal                       │",
    "└────────────────────────────────────────────────────────┘",
  ],
}

export function Terminal() {
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: "",
      output: [
        "Welcome to Atul's Terminal Portfolio v1.0.0",
        "Type 'help' to see available commands.",
        "",
      ],
    },
  ])
  const [currentInput, setCurrentInput] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault()
    const cmd = currentInput.trim().toLowerCase()

    if (cmd === "clear") {
      setHistory([
        {
          command: "",
          output: ["Terminal cleared. Type 'help' for commands.", ""],
        },
      ])
      setCurrentInput("")
      return
    }

    const output = commands[cmd]
    if (output) {
      setHistory((prev) => [...prev, { command: currentInput, output }])
    } else if (cmd === "") {
      setHistory((prev) => [...prev, { command: "", output: [""] }])
    } else {
      setHistory((prev) => [
        ...prev,
        {
          command: currentInput,
          output: [`Command not found: ${cmd}. Type 'help' for available commands.`],
          isError: true,
        },
      ])
    }
    setCurrentInput("")
  }

  const focusInput = () => {
    inputRef.current?.focus()
  }

  return (
    <section
      ref={sectionRef}
      id="terminal"
      className="py-20 px-4 relative"
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Interactive</span>{" "}
            <span className="text-white">Terminal</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore my portfolio through the command line. Type commands to learn more about me.
          </p>
        </div>

        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div
            className="rounded-xl overflow-hidden border border-[#00aaff]/30 shadow-[0_0_30px_rgba(0,170,255,0.15)]"
            onClick={focusInput}
          >
            {/* Terminal Header */}
            <div className="bg-[#1a1a2e] px-4 py-3 flex items-center gap-3 border-b border-[#00aaff]/20">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <TerminalIcon className="w-4 h-4" />
                <span>atul@portfolio:~</span>
              </div>
            </div>

            {/* Terminal Body */}
            <div
              ref={terminalRef}
              className="bg-[#0d0d1a] p-4 h-80 overflow-y-auto font-mono text-sm cursor-text"
            >
              {history.map((entry, idx) => (
                <div key={idx} className="mb-2">
                  {entry.command && (
                    <div className="flex items-center gap-2">
                      <span className="text-[#00aaff]">atul@portfolio</span>
                      <span className="text-gray-500">:</span>
                      <span className="text-[#00fff0]">~</span>
                      <span className="text-gray-500">$</span>
                      <span className="text-white ml-2">{entry.command}</span>
                    </div>
                  )}
                  <div className={entry.isError ? "text-red-400" : "text-[#00ff88]"}>
                    {entry.output.map((line, lineIdx) => (
                      <div key={lineIdx} className="whitespace-pre">
                        {line || "\u00A0"}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Input Line */}
              <form onSubmit={handleCommand} className="flex items-center gap-2">
                <span className="text-[#00aaff]">atul@portfolio</span>
                <span className="text-gray-500">:</span>
                <span className="text-[#00fff0]">~</span>
                <span className="text-gray-500">$</span>
                <div className="flex-1 flex items-center ml-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    className="flex-1 bg-transparent text-white outline-none caret-[#00aaff]"
                    autoFocus
                    spellCheck={false}
                    autoComplete="off"
                  />
                  <span className="w-2 h-5 bg-[#00aaff] animate-pulse" />
                </div>
              </form>
            </div>
          </div>

          {/* Quick Commands */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {["whoami", "skills", "projects", "contact", "help"].map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  setCurrentInput(cmd)
                  inputRef.current?.focus()
                }}
                className="px-3 py-1.5 text-xs font-mono rounded-full glass glass-hover text-[#00aaff] hover:text-[#00fff0] transition-all duration-300"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
