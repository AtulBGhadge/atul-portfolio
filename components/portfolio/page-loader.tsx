"use client"

import { useEffect, useState } from "react"

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFading(true)
    }, 1200)

    const hideTimer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center bg-[#0a0a0a] transition-opacity duration-300 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00aaff]/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#00fff0]/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "0.5s" }} />
      </div>

      {/* ABG Initials */}
      <div className="relative">
        <h1 
          className="text-6xl md:text-8xl font-bold tracking-wider"
          style={{
            background: "linear-gradient(135deg, #00aaff 0%, #00fff0 50%, #00aaff 100%)",
            backgroundSize: "200% 200%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "gradient-shift 2s ease infinite",
            textShadow: "0 0 40px rgba(0, 170, 255, 0.5)",
            filter: "drop-shadow(0 0 30px rgba(0, 170, 255, 0.6)) drop-shadow(0 0 60px rgba(0, 255, 240, 0.4))",
          }}
        >
          ABG
        </h1>
        
        {/* Animated underline */}
        <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-[#00aaff] to-transparent rounded-full overflow-hidden">
          <div 
            className="h-full w-1/2 bg-gradient-to-r from-[#00aaff] to-[#00fff0] rounded-full"
            style={{
              animation: "slide-loader 1s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-loader {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(200%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  )
}
