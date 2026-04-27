"use client"

import { useEffect, useRef, useState } from "react"
import { Globe, Bot, BarChart3 } from "lucide-react"

const services = [
  {
    icon: Globe,
    category: "Web Development",
    title: "Website & Portfolio Creation",
    description:
      "I design and build stunning animated portfolio websites and personal sites just like this one — fully responsive, modern, and impressive.",
  },
  {
    icon: Bot,
    category: "AI Development",
    title: "AI Chatbot Development",
    description:
      "I build AI-powered chatbots and query-handling tools using Python that can answer questions, automate responses, and handle real user interactions.",
  },
  {
    icon: BarChart3,
    category: "Data Services",
    title: "Data Analysis & Insights",
    description:
      "I analyze your raw data using Python and SQL to find patterns, generate visualizations, and give you actionable insights.",
  },
]

export function Services() {
  const [isVisible, setIsVisible] = useState(false)
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          services.forEach((_, idx) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, idx])
            }, idx * 200)
          })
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
      ref={sectionRef}
      id="services"
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00aaff]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-white">How I Can</span>{" "}
            <span className="text-gradient">Help You</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Services I offer to bring your ideas to life
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            const isCardVisible = visibleCards.includes(idx)

            return (
              <div
                key={idx}
                className={`group relative transition-all duration-700 ${
                  isCardVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Animated Border */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00aaff] to-[#00fff0] rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500 group-hover:blur-sm" />

                {/* Card Content */}
                <div className="relative h-full p-8 rounded-2xl bg-[#0a0a0a]/90 border border-[#00aaff]/20 group-hover:border-transparent transition-all duration-500 backdrop-blur-xl">
                  {/* Category Badge */}
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#00aaff]/10 to-[#00fff0]/10 border border-[#00aaff]/30 mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#00aaff] mr-2 animate-pulse shadow-[0_0_8px_rgba(0,170,255,0.8)]" />
                    <span className="text-xs font-medium text-[#00aaff] uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00aaff]/20 to-[#00fff0]/20 border border-[#00aaff]/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,170,255,0.4)] transition-all duration-500">
                    <Icon className="w-8 h-8 text-[#00aaff] group-hover:text-[#00fff0] transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-gradient transition-all duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  {/* Decorative Corner */}
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#00aaff]/20 rounded-br-lg group-hover:border-[#00aaff]/50 transition-colors duration-300" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
