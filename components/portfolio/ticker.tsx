"use client"

const tickerItems = [
  "Open to Work",
  "Python Developer",
  "Data Enthusiast",
  "Problem Solver",
  "Available for Freelance",
  "Fast Learner",
  "B.Tech 2025 Graduate",
]

export function Ticker() {
  return (
    <div className="py-4 overflow-hidden bg-gradient-to-r from-[#0a0a0a] via-[#0d0d1a] to-[#0a0a0a] border-y border-[#00aaff]/10">
      <div className="relative flex">
        {/* First copy */}
        <div className="flex animate-ticker whitespace-nowrap">
          {tickerItems.map((item, idx) => (
            <span
              key={`a-${idx}`}
              className="mx-8 text-sm md:text-base font-medium text-gray-400 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00aaff] shadow-[0_0_8px_rgba(0,170,255,0.8)]" />
              {item}
            </span>
          ))}
        </div>
        {/* Second copy for seamless loop */}
        <div className="flex animate-ticker whitespace-nowrap">
          {tickerItems.map((item, idx) => (
            <span
              key={`b-${idx}`}
              className="mx-8 text-sm md:text-base font-medium text-gray-400 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00aaff] shadow-[0_0_8px_rgba(0,170,255,0.8)]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-ticker {
          animation: ticker 30s linear infinite;
        }
      `}</style>
    </div>
  )
}
