"use client"

import { useEffect, useState } from "react"
import { Github, Linkedin, ChevronDown } from "lucide-react"

const titles = [
  "Computer Engineering Graduate",
  "Python Developer",
  "Data Enthusiast",
  "Problem Solver",
]

export function Hero() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const currentTitle = titles[currentTitleIndex]
    const typeSpeed = isDeleting ? 50 : 100
    const pauseTime = 2000

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length)
        }
      }
    }, typeSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentTitleIndex])

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 pt-20"
    >
      <div className="text-center z-10 max-w-4xl mx-auto">
        {/* Animated Name */}
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4 md:mb-6 tracking-tight">
            <span className="text-white">ATUL </span>
            <span className="text-gradient">BHARAT</span>
            <br />
            <span className="text-white">GHADGE</span>
          </h1>
          
          {/* Open to Work Badge */}
          <div className="flex items-center justify-center gap-2 mb-4 px-4 py-2 rounded-full glass border border-green-500/30">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
            </span>
            <span className="text-sm text-green-400 font-medium tracking-wide">
              Open to Work · Available for Freelance Projects
            </span>
          </div>
        </div>

        {/* Typing Animation */}
        <div
          className={`h-8 md:h-10 mb-6 md:mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-lg md:text-xl lg:text-2xl text-gray-400">
            <span className="text-[#00aaff]">{displayText}</span>
            <span className="inline-block w-0.5 h-6 md:h-7 bg-[#00aaff] ml-1 animate-pulse" />
          </p>
        </div>

        {/* Social Links */}
        <div
          className={`flex items-center justify-center gap-4 md:gap-6 mb-8 md:mb-10 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="https://www.linkedin.com/in/atul-ghadge/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-full glass glass-hover transition-all duration-300"
          >
            <Linkedin className="w-5 h-5 text-[#00aaff] group-hover:text-[#00fff0] transition-colors" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
              LinkedIn
            </span>
          </a>
          <a
            href="https://github.com/AtulBGhadge"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-2 rounded-full glass glass-hover transition-all duration-300"
          >
            <Github className="w-5 h-5 text-[#00aaff] group-hover:text-[#00fff0] transition-colors" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
              GitHub
            </span>
          </a>
        </div>

        {/* Hire Me Button */}
        <div
          className={`transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }}
            className="inline-block px-8 py-4 text-lg font-semibold text-[#0a0a0a] bg-gradient-to-r from-[#00aaff] to-[#00fff0] rounded-full btn-glow animate-glow transition-all duration-300 hover:scale-105"
          >
            Hire Me
          </a>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToAbout}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-[#00aaff] animate-bounce transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Scroll to about section"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 md:w-64 md:h-64 bg-[#00aaff]/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-10 w-32 h-32 md:w-48 md:h-48 bg-[#00fff0]/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />
    </section>
  )
}
