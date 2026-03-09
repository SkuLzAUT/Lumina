"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, Check, ClipboardList, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisFormProps {
  onComplete: (data: Record<string, string>) => void
}

const steps = [
  {
    id: "difficulties",
    title: "Was fällt dir derzeit schwer?",
    description: "Beschreibe kurz, welche Bereiche deines Lebens dich gerade herausfordern.",
    type: "textarea",
    placeholder: "z.B. Ich fühle mich oft erschöpft und unmotiviert..."
  },
  {
    id: "concerns",
    title: "Was bedrückt dich?",
    description: "Teile uns mit, welche Sorgen oder Gedanken dich belasten.",
    type: "textarea",
    placeholder: "z.B. Ich mache mir Sorgen um..."
  },
  {
    id: "duration",
    title: "Seit wann fehlt dir die Energie?",
    description: "Wie lange hast du bereits das Gefühl, dass dir Energie fehlt?",
    type: "select",
    options: [
      "Seit einigen Wochen",
      "Seit einigen Monaten",
      "Seit über einem Jahr",
      "Schon immer, mehr oder weniger"
    ]
  },
  {
    id: "contact",
    title: "Wie können wir dich erreichen?",
    description: "Hinterlasse deine Kontaktdaten für die persönliche Beratung.",
    type: "contact"
  }
]

export function AnalysisForm({ onComplete }: AnalysisFormProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setIsSubmitted(true)
      onComplete(formData)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const currentStepData = steps[currentStep]
  const isCurrentStepValid = () => {
    if (currentStepData.type === "contact") {
      return formData.name && formData.email
    }
    return formData[currentStepData.id]?.trim()
  }

  if (isSubmitted) {
    return (
      <section id="analyse" className="py-24 md:py-32 px-6 bg-muted">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4">
            Vielen Dank für deine Offenheit!
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Wir haben deine Angaben erhalten und werden uns innerhalb von 24 Stunden 
            persönlich bei dir melden, um deine individuelle Lichtenergie-Übertragung zu besprechen.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">Dein Weg zur Lichtenergie beginnt</span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="analyse" className="py-24 md:py-32 px-6 bg-muted">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <ClipboardList className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80">Persönliche Analyse</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Lass uns verstehen, wo du stehst
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            Beantworte einige kurze Fragen, damit wir deine Lichtenergie-Übertragung 
            optimal auf dich abstimmen können.
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-10">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">Schritt {currentStep + 1} von {steps.length}</span>
            <span className="text-sm text-muted-foreground">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Form card */}
        <div className="bg-card rounded-2xl border border-border p-8 md:p-10 shadow-lg shadow-primary/5">
          <h3 className="text-xl md:text-2xl font-semibold text-card-foreground mb-2">
            {currentStepData.title}
          </h3>
          <p className="text-muted-foreground mb-6">
            {currentStepData.description}
          </p>

          {/* Form fields based on step type */}
          {currentStepData.type === "textarea" && (
            <Textarea
              value={formData[currentStepData.id] || ""}
              onChange={(e) => updateFormData(currentStepData.id, e.target.value)}
              placeholder={currentStepData.placeholder}
              className="min-h-[150px] bg-background border-input focus:border-primary resize-none"
            />
          )}

          {currentStepData.type === "select" && (
            <div className="grid gap-3">
              {currentStepData.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => updateFormData(currentStepData.id, option)}
                  className={cn(
                    "w-full p-4 text-left rounded-xl border-2 transition-all",
                    formData[currentStepData.id] === option
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border bg-background text-foreground hover:border-primary/50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                      formData[currentStepData.id] === option
                        ? "border-primary bg-primary"
                        : "border-muted-foreground"
                    )}>
                      {formData[currentStepData.id] === option && (
                        <Check className="w-3 h-3 text-primary-foreground" />
                      )}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {currentStepData.type === "contact" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                  Dein Name
                </Label>
                <Input
                  id="name"
                  value={formData.name || ""}
                  onChange={(e) => updateFormData("name", e.target.value)}
                  placeholder="Vor- und Nachname"
                  className="bg-background border-input focus:border-primary"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                  E-Mail-Adresse
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email || ""}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  placeholder="deine@email.de"
                  className="bg-background border-input focus:border-primary"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-foreground mb-2 block">
                  Telefon (optional)
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone || ""}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  placeholder="+49 123 456789"
                  className="bg-background border-input focus:border-primary"
                />
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück
            </Button>
            <Button
              onClick={handleNext}
              disabled={!isCurrentStepValid()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {currentStep === steps.length - 1 ? (
                <>
                  Absenden
                  <Check className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Weiter
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Privacy note */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Deine Angaben werden vertraulich behandelt und nur für deine persönliche 
          Lichtenergie-Beratung verwendet.
        </p>
      </div>
    </section>
  )
}
