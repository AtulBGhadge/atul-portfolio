"use client"

import { useEffect, useState, useRef } from "react"
import { FolderKanban, Award, GraduationCap, Trophy } from "lucide-react"

const stats = [
  { label: "Projects", value: 3, suffix: "+", icon: FolderKanban },
  { label: "Certifications", value: 4, suffix: "+", icon: Award },
  { label: "CGPA", value: 8.39, suffix: "", decimals: 2, icon: GraduationCap },
  { label: "Award", value: 1, suffix: "", icon: Trophy },
]

function AnimatedNumber({ 
  value, 
  suffix, 
  decimals = 0, 
  isVisible 
}: { 
  value: number
  suffix: string
  decimals?: number
  isVisible: boolean 
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const stepTime = duration / steps
    const increment = value / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(value, increment * step)
      setDisplayValue(current)

      if (step >= steps) {
        clearInterval(timer)
        setDisplayValue(value)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <span className="text-gradient notranslate" translate="no">
      {decimals > 0 ? displayValue.toFixed(decimals) : Math.floor(displayValue)}
      {suffix}
    </span>
  )
}

export function Stats() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="py-16 px-4 relative"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className={`relative group text-center p-6 rounded-2xl glass glass-hover transition-all duration-700 ${
                  isVisible 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00aaff]/0 to-[#00fff0]/0 group-hover:from-[#00aaff]/10 group-hover:to-[#00fff0]/10 transition-all duration-300" />
                
                <div className="relative z-10">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-xl bg-[#00aaff]/10 group-hover:bg-[#00aaff]/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-[#00aaff] group-hover:text-[#00fff0] transition-colors duration-300" />
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">
                    <AnimatedNumber 
                      value={stat.value} 
                      suffix={stat.suffix} 
                      decimals={stat.decimals}
                      isVisible={isVisible} 
                    />
                  </div>
                  <div className="text-sm md:text-base text-gray-400 group-hover:text-gray-300 transition-colors">
                    {stat.label}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
