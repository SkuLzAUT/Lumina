"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Sun } from "lucide-react"

export function HeroSection() {
  const scrollToForm = () => {
    const formSection = document.getElementById("analyse")
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sun className="w-8 h-8 text-primary" />
            <span className="text-xl font-semibold tracking-tight text-foreground">
              Lumina Lichtenergie
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#mission" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Mission
            </a>
            <a href="#team" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Team
            </a>
            <a href="#analyse" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Analyse
            </a>
            <a href="#angebot" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Angebot
            </a>
          </div>
        </div>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-foreground/80">Individuelle Energiearbeit</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground leading-tight mb-6 text-balance">
          Finde auch du heute deine Lichtenergie und lebe wie nie zuvor!
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Entdecke die transformative Kraft der Lichtenergie und bringe Harmonie, 
          Klarheit und neue Lebensfreude in deinen Alltag.
        </p>
        
        <Button 
          onClick={scrollToForm}
          size="lg" 
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium rounded-full shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Jetzt Energie aktivieren
        </Button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/40 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
