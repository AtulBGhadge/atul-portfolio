"use client"

import { useEffect, useRef, useState } from "react"
import { Trophy, Star, Target, Sparkles } from "lucide-react"

const achievements = [
  {
    title: "1st Prize - Campus Project Presentation",
    description:
      "Won first place in the campus-wide project presentation competition, showcasing innovative technical solutions and strong presentation skills.",
    icon: Trophy,
    highlight: true,
  },
]

const stats = [
  { label: "CGPA", value: "8.39", icon: Star },
  { label: "Projects", value: "3+", icon: Target },
  { label: "Certifications", value: "4+", icon: Sparkles },
]

export function Achievements() {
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
      id="achievements"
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
            My <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00aaff] to-[#00fff0] mx-auto rounded-full" />
        </div>

        {/* Main Achievement */}
        {achievements.map((achievement, index) => (
          <div
            key={achievement.title}
            className={`relative max-w-3xl mx-auto mb-12 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="relative glass rounded-2xl p-8 md:p-10 overflow-hidden group">
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00aaff] via-[#00fff0] to-[#00aaff] opacity-50 animate-gradient" style={{ padding: "2px" }}>
                <div className="absolute inset-[2px] bg-[#0a0a0a] rounded-2xl" />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                {/* Trophy Icon */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFA500] flex items-center justify-center shadow-lg shadow-[#FFD700]/30 animate-float">
                  <achievement.icon className="w-10 h-10 text-[#0a0a0a]" />
                </div>

                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <span className="text-2xl">🏆</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gradient">
                      {achievement.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>

              {/* Sparkle Effects */}
              <div className="absolute top-4 right-4 text-[#FFD700] animate-pulse-glow">✨</div>
              <div className="absolute bottom-4 left-4 text-[#FFD700] animate-pulse-glow" style={{ animationDelay: "0.5s" }}>✨</div>
            </div>
          </div>
        ))}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`glass glass-hover rounded-xl p-6 text-center transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#00aaff]/20 to-[#00fff0]/20 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-[#00aaff]" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
