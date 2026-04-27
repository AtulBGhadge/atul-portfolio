"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Code, Database, Brain } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "B.Tech Graduate",
    description: "Computer Engineering from Dr. D.Y. Patil College, Pune (2025)",
  },
  {
    icon: Code,
    title: "Python Developer",
    description: "Building practical tools and automation solutions",
  },
  {
    icon: Database,
    title: "Data Enthusiast",
    description: "Transforming raw data into meaningful insights",
  },
  {
    icon: Brain,
    title: "ML Explorer",
    description: "Exploring machine learning for real-world applications",
  },
]

export function About() {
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
      id="about"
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
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00aaff] to-[#00fff0] mx-auto rounded-full" />
        </div>

        {/* Bio */}
        <div
          className={`glass rounded-2xl p-6 md:p-10 mb-12 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-center max-w-3xl mx-auto">
            I&apos;m a <span className="text-[#00aaff] font-semibold">Computer Engineering graduate</span> passionate about 
            Python, data analysis, and building real-world solutions. I love turning raw data into 
            meaningful insights and building practical tools that solve problems. With a{" "}
            <span className="text-[#00fff0] font-semibold">CGPA of 8.39</span>, I&apos;m eager to contribute 
            to innovative teams and grow as a software developer.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`glass glass-hover rounded-xl p-6 text-center transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#00aaff]/20 to-[#00fff0]/20 flex items-center justify-center">
                <item.icon className="w-8 h-8 text-[#00aaff]" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
