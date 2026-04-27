"use client"

import { useEffect, useState } from "react"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [trailPositions, setTrailPositions] = useState<{ x: number; y: number }[]>([])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener("mousemove", updatePosition)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      window.removeEventListener("mousemove", updatePosition)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setTrailPositions((prev) => {
        const newTrail = [position, ...prev.slice(0, 5)]
        return newTrail
      })
    }, 30)

    return () => clearInterval(interval)
  }, [position])

  // Hide on mobile/touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null
  }

  return (
    <>
      {/* Trail effect */}
      {trailPositions.map((pos, index) => (
        <div
          key={index}
          className="fixed pointer-events-none z-[9999] rounded-full"
          style={{
            left: pos.x - 8,
            top: pos.y - 8,
            width: 16 - index * 2,
            height: 16 - index * 2,
            background: `rgba(0, 170, 255, ${0.3 - index * 0.05})`,
            opacity: isVisible ? 1 - index * 0.15 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
      ))}
      {/* Main cursor */}
      <div
        className="fixed pointer-events-none z-[9999] rounded-full mix-blend-screen"
        style={{
          left: position.x - 16,
          top: position.y - 16,
          width: 32,
          height: 32,
          border: "2px solid #00aaff",
          boxShadow: "0 0 20px rgba(0, 170, 255, 0.6), 0 0 40px rgba(0, 170, 255, 0.3), inset 0 0 10px rgba(0, 170, 255, 0.2)",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.3s ease, transform 0.1s ease",
        }}
      />
      {/* Inner dot */}
      <div
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          left: position.x - 3,
          top: position.y - 3,
          width: 6,
          height: 6,
          background: "#00fff0",
          boxShadow: "0 0 10px #00fff0",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
    </>
  )
}
