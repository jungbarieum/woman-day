"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { PersonalityQuiz } from "@/components/personality-quiz"
import { FaceRecognition } from "@/components/face-recognition"
import { DedicationsSection } from "@/components/dedications-section"
import { Navigation } from "@/components/navigation"

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("hero")

  return (
    <main className="min-h-screen bg-background">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <div className="relative">
        {/* Decorative Elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-40 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-silver/10 rounded-full blur-2xl" />
        </div>

        <section id="hero">
          <HeroSection onNavigate={setActiveSection} />
        </section>

        <section id="quiz" className="py-20">
          <PersonalityQuiz />
        </section>

        <section id="face" className="py-20 bg-card/50">
          <FaceRecognition />
        </section>

        <section id="dedications" className="py-20">
          <DedicationsSection />
        </section>

        {/* Footer */}
        <footer className="py-10 border-t border-border/50 bg-card/30">
          <div className="container mx-auto px-4 text-center">
            <p className="text-muted-foreground">
            صُنع من قبل رئيس نادي VEX - 2026 
            </p>
            <p className="text-silver mt-2 text-sm">
            بين سطور هذا الموقع، هناك دائمًا متسع لجمالكِ ♡
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}
