"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { MissionSection } from "@/components/mission-section"
import { TeamSection } from "@/components/team-section"
import { AnalysisForm } from "@/components/analysis-form"
import { OfferSection } from "@/components/offer-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [formData, setFormData] = useState<Record<string, string>>({})

  const handleFormComplete = (data: Record<string, string>) => {
    setFormData(data)
    console.log("Form completed:", data)
  }

  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <MissionSection />
      <TeamSection />
      <AnalysisForm onComplete={handleFormComplete} />
      <OfferSection />
      <Footer />
    </main>
  )
}
