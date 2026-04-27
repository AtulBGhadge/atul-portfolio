"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase, Award, Calendar } from "lucide-react"

const experience = [
  {
    type: "work",
    title: "Python Development Intern",
    organization: "Code Clause",
    location: "Remote",
    description:
      "Worked on Python development projects, gaining hands-on experience in software development, debugging, and best practices for clean code.",
  },
]

const certifications = [
  {
    title: "AI-ML Virtual Internship",
    issuer: "Google",
    icon: "🤖",
  },
  {
    title: "Python Development Internship",
    issuer: "Code Clause",
    icon: "🐍",
  },
  {
    title: "Technology Software Development Job Simulation",
    issuer: "Citi / Forage",
    icon: "💻",
  },
  {
    title: "Fundamentals of Java",
    issuer: "Coursera",
    icon: "☕",
  },
]

export function Experience() {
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
      id="experience"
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
            Experience & <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00aaff] to-[#00fff0] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Experience Timeline */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00aaff] to-[#00fff0] flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <h3 className="text-2xl font-bold text-white">Work Experience</h3>
            </div>

            <div className="relative pl-8 border-l-2 border-[#00aaff]/30">
              {experience.map((exp, index) => (
                <div key={index} className="relative mb-8 last:mb-0">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-gradient-to-br from-[#00aaff] to-[#00fff0] shadow-lg shadow-[#00aaff]/30" />
                  
                  <div className="glass glass-hover rounded-xl p-6">
                    <h4 className="text-xl font-semibold text-white mb-1">
                      {exp.title}
                    </h4>
                    <p className="text-[#00aaff] font-medium mb-2">
                      {exp.organization}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00fff0] to-[#00aaff] flex items-center justify-center">
                <Award className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <h3 className="text-2xl font-bold text-white">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={cert.title}
                  className="glass glass-hover rounded-xl p-5 flex items-start gap-4 transition-all duration-300"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00aaff]/20 to-[#00fff0]/20 flex items-center justify-center text-2xl flex-shrink-0">
                    {cert.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-[#00fff0]">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
