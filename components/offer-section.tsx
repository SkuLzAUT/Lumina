"use client"

import { Button } from "@/components/ui/button"
import { Check, Gift, Sparkles, Star } from "lucide-react"

const features = [
  "Individuelle Energieanalyse",
  "Persönliche Lichtenergie-Übertragung",
  "Abstimmung auf deine Situation",
  "Nachbetreuung per E-Mail",
  "Auch für andere Personen buchbar"
]

export function OfferSection() {
  const scrollToForm = () => {
    const formSection = document.getElementById("analyse")
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="angebot" className="py-24 md:py-32 px-6 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-8">
            <Gift className="w-4 h-4 text-primary" />
            <span className="text-sm text-secondary-foreground/80">Unser Angebot</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-secondary-foreground mb-6 text-balance">
            Individuelle Lichtenergie-Übertragung
          </h2>

          <p className="text-lg text-secondary-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Eine auf dich abgestimmte Energieübertragung, die dir hilft, 
            wieder in deine volle Kraft zu kommen.
          </p>
        </div>

        {/* Pricing card */}
        <div className="bg-card rounded-3xl border border-border p-8 md:p-12 shadow-xl shadow-primary/5 max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-2">Einmaliger Beitrag</p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-5xl md:text-6xl font-bold text-card-foreground">30</span>
              <span className="text-2xl font-semibold text-card-foreground">EUR</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Keine versteckten Kosten, keine Abonnements
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-card-foreground">{feature}</span>
              </div>
            ))}
          </div>

          <Button 
            onClick={scrollToForm}
            size="lg" 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-medium rounded-xl shadow-lg shadow-primary/25"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Jetzt Analyse starten
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Du kannst die Lichtenergie-Übertragung auch für einen geliebten Menschen 
            als Geschenk buchen.
          </p>
        </div>

        {/* Additional CTA text */}
        <div className="text-center mt-16">
          <p className="text-xl md:text-2xl font-medium text-secondary-foreground mb-4 text-balance">
            Bereit, dein Leben mit neuer Energie zu füllen?
          </p>
          <p className="text-secondary-foreground/70 max-w-xl mx-auto">
            Tausende Menschen haben bereits ihre Lichtenergie aktiviert. 
            Werde auch du Teil dieser Gemeinschaft.
          </p>
        </div>
      </div>
    </section>
  )
}
