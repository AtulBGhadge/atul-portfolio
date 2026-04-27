"use client"

import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "Java", "C/C++"],
    usedIn: "Spill Shield, Resume Scanner, Dubai Property Prediction",
  },
  {
    title: "Data & ML",
    skills: ["Data Analysis", "Machine Learning", "SQL"],
    usedIn: "Dubai Property Prediction, Spill Shield",
  },
  {
    title: "Tools",
    skills: ["Excel", "HTML/CSS", "Image Annotation", "Microsoft 365", "AI Tools", "N8N Automation"],
    usedIn: "Spill Shield, Data Analysis Projects, Workflow Automation",
  },
  {
    title: "Concepts",
    skills: ["DSA", "DBMS"],
    usedIn: "Academic Projects, Problem Solving",
  },
]

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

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
      id="skills"
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 bg-[#0a0a0a]/50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00aaff] to-[#00fff0] mx-auto rounded-full" />
        </div>

        {/* Skills Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`glass glass-hover rounded-2xl p-6 md:p-8 transition-all duration-700 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Category Title */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-5 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#00aaff] to-[#00fff0] group-hover:animate-pulse" />
                {category.title}
              </h3>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-3 mb-5">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-[#00aaff]/10 to-[#00fff0]/10 border border-[#00aaff]/30 text-white shadow-[0_0_15px_rgba(0,170,255,0.15)] hover:shadow-[0_0_25px_rgba(0,170,255,0.4)] hover:border-[#00fff0]/60 hover:from-[#00aaff]/20 hover:to-[#00fff0]/20 transition-all duration-300 cursor-default ${
                      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                    }`}
                    style={{ transitionDelay: `${index * 150 + skillIndex * 100 + 200}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Used In Line */}
              <p className="text-xs text-gray-500 border-t border-white/5 pt-4">
                <span className="text-[#00aaff]/70">Used in:</span>{" "}
                <span className="text-gray-400">{category.usedIn}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
