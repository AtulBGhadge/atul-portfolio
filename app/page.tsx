"use client"

import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { Stats } from "@/components/portfolio/stats"
import { Skills } from "@/components/portfolio/skills"
import { Projects } from "@/components/portfolio/projects"
import { Experience } from "@/components/portfolio/experience"
import { Achievements } from "@/components/portfolio/achievements"
import { Contact } from "@/components/portfolio/contact"
import { Navbar } from "@/components/portfolio/navbar"
import { ParticleBackground } from "@/components/portfolio/particle-background"
import { CustomCursor } from "@/components/portfolio/custom-cursor"
import { PageLoader } from "@/components/portfolio/page-loader"
import { ScrollProgress } from "@/components/portfolio/scroll-progress"
import { Terminal } from "@/components/portfolio/terminal"
import { Journey } from "@/components/portfolio/journey"
import { Services } from "@/components/portfolio/services"
import { Ticker } from "@/components/portfolio/ticker"

export default function Portfolio() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />
      <main className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
        <ParticleBackground />
        <Navbar />
        <Hero />
        <Ticker />
        <About />
        <Stats />
        <Skills />
        <Journey />
        <Projects />
        <Services />
        <Ticker />
        <Experience />
        <Terminal />
        <Achievements />
        <Contact />
        <footer className="py-8 text-center text-muted-foreground border-t border-border">
          <p>&copy; {new Date().getFullYear()} Atul Bharat Ghadge. All rights reserved.</p>
        </footer>
      </main>
    </>
  )
}
