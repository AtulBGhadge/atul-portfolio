"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, Shield, Home, FileText } from "lucide-react"

const projects = [
  {
    title: "Spill Shield",
    description:
      "Oil Spill Detection system using SAR (Synthetic Aperture Radar) imagery and Python. Implements image processing and machine learning techniques to identify and classify oil spills in maritime environments.",
    tags: ["Python", "ML", "Image Annotation", "SAR"],
    icon: Shield,
    gradient: "from-[#00aaff] to-[#0066ff]",
  },
  {
    title: "Dubai Property Price Prediction",
    description:
      "Machine Learning model for predicting property prices in Dubai real estate market. Features data visualization, feature engineering, and regression analysis for accurate price estimation.",
    tags: ["Python", "ML", "Data Viz", "Regression"],
    icon: Home,
    gradient: "from-[#00fff0] to-[#00aaff]",
  },
  {
    title: "Resume Scanner",
    description:
      "Python-based tool to parse, analyze, and extract information from resumes. Uses Natural Language Processing to identify key skills, experience, and qualifications for automated resume screening.",
    tags: ["Python", "NLP", "Automation", "Parsing"],
    icon: FileText,
    gradient: "from-[#00ff88] to-[#00fff0]",
  },
]

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00aaff] to-[#00fff0] mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative glass rounded-2xl overflow-hidden transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Gradient Border on Hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                style={{ padding: "1px" }}
              >
                <div className="absolute inset-[1px] bg-[#0a0a0a] rounded-2xl" />
              </div>

              {/* Content */}
              <div className="relative p-6 md:p-8 z-10">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300`}
                >
                  <project.icon className="w-7 h-7 text-[#0a0a0a]" />
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-[#00aaff]/10 text-[#00aaff] border border-[#00aaff]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#00aaff] transition-colors">
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#00fff0] transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </button>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
