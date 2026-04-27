"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Briefcase, Trophy, Code, Award } from "lucide-react"

const milestones = [
  {
    year: "2021",
    title: "Started B.Tech Computer Engineering",
    description: "Began my journey at Dr. D.Y. Patil College, Pune",
    icon: GraduationCap,
  },
  {
    year: "2023",
    title: "Built Spill Shield",
    description: "Developed Oil Spill Detection System using Python and ML",
    icon: Code,
  },
  {
    year: "2024",
    title: "Python Development Internship",
    description: "Joined Code Clause as Python Development Intern (Remote)",
    icon: Briefcase,
  },
  {
    year: "2024",
    title: "1st Prize Winner",
    description: "Won Campus Project Presentation Competition",
    icon: Trophy,
  },
  {
    year: "2025",
    title: "Graduated with CGPA 8.39",
    description: "Now seeking opportunities in Python & Data roles",
    icon: Award,
  },
]

export function Journey() {
  const [isVisible, setIsVisible] = useState(false)
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate cards one by one
          milestones.forEach((_, idx) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, idx])
            }, idx * 400)
          })
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="py-20 px-4 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-white">My</span>{" "}
            <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Key milestones that shaped my career path
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Central Glowing Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#00aaff]/30 to-transparent" />
          <div
            className="absolute left-1/2 top-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#00aaff] to-[#00fff0] shadow-[0_0_15px_rgba(0,170,255,0.8)] transition-all duration-1000 ease-out"
            style={{
              height: isVisible ? "100%" : "0%",
            }}
          />

          {/* Milestones */}
          <div className="relative space-y-12 md:space-y-16">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon
              const isLeft = idx % 2 === 0
              const isCardVisible = visibleCards.includes(idx)

              return (
                <div
                  key={idx}
                  className={`relative flex items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col md:gap-8`}
                >
                  {/* Card */}
                  <div
                    className={`w-full md:w-[calc(50%-40px)] transition-all duration-700 ${
                      isCardVisible
                        ? "opacity-100 translate-x-0"
                        : isLeft
                        ? "opacity-0 -translate-x-12"
                        : "opacity-0 translate-x-12"
                    }`}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <div
                      className={`p-6 rounded-2xl glass border border-[#00aaff]/20 hover:border-[#00aaff]/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,170,255,0.2)] ${
                        isLeft ? "md:text-right" : "md:text-left"
                      } text-center md:text-inherit`}
                    >
                      {/* Year Badge */}
                      <div
                        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#00aaff]/20 to-[#00fff0]/20 border border-[#00aaff]/30 mb-4 ${
                          isLeft ? "md:float-right md:ml-4" : "md:float-left md:mr-4"
                        }`}
                      >
                        <span className="text-[#00aaff] font-bold text-lg">
                          {milestone.year}
                        </span>
                      </div>

                      <div className="clear-both">
                        <div
                          className={`flex items-center gap-3 mb-3 ${
                            isLeft ? "md:justify-end" : "md:justify-start"
                          } justify-center`}
                        >
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#00aaff] to-[#00fff0] flex items-center justify-center">
                            <Icon className="w-5 h-5 text-[#0a0a0a]" />
                          </div>
                          <h3 className="text-lg font-semibold text-white">
                            {milestone.title}
                          </h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden md:block">
                    <div
                      className={`relative transition-all duration-500 ${
                        isCardVisible ? "scale-100" : "scale-0"
                      }`}
                    >
                      <div className="w-5 h-5 rounded-full bg-[#0a0a0a] border-2 border-[#00aaff] shadow-[0_0_20px_rgba(0,170,255,0.8)]">
                        <div className="absolute inset-0 rounded-full bg-[#00aaff] animate-ping opacity-30" />
                      </div>
                    </div>
                  </div>

                  {/* Mobile Dot */}
                  <div className="md:hidden my-4">
                    <div
                      className={`relative mx-auto transition-all duration-500 ${
                        isCardVisible ? "scale-100" : "scale-0"
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-gradient-to-r from-[#00aaff] to-[#00fff0] shadow-[0_0_15px_rgba(0,170,255,0.8)]" />
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-[calc(50%-40px)]" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
