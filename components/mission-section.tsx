import { Heart, Lightbulb, Star } from "lucide-react"

export function MissionSection() {
  return (
    <section id="mission" className="py-24 md:py-32 px-6 bg-secondary">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-8">
          <Heart className="w-4 h-4 text-primary" />
          <span className="text-sm text-secondary-foreground/80">Unsere Mission</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-secondary-foreground mb-8 text-balance">
          In einer Welt, die oft grau erscheint, bringen wir das Licht zurück
        </h2>

        <p className="text-lg md:text-xl text-secondary-foreground/70 leading-relaxed mb-12 max-w-3xl mx-auto">
          Wir leben in einer Zeit, in der viele Menschen sich erschöpft, orientierungslos 
          und von ihrer inneren Energie abgeschnitten fühlen. Die Hektik des Alltags, 
          ständige Anforderungen und die Last der Verantwortung können unsere Lebensfreude dämpfen.
        </p>

        <p className="text-lg md:text-xl text-secondary-foreground/70 leading-relaxed mb-16 max-w-3xl mx-auto">
          Bei <span className="text-primary font-semibold">Lumina Lichtenergie</span> haben 
          wir uns einer klaren Mission verschrieben: Wir helfen Menschen dabei, wieder Zugang 
          zu ihrer inneren Lichtquelle zu finden – für mehr Freude, Klarheit und ein erfülltes Leben.
        </p>

        {/* Mission pillars */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-3">Klarheit</h3>
            <p className="text-secondary-foreground/70 leading-relaxed">
              Wir helfen dir, den Nebel zu lichten und deinen Weg wieder klar zu erkennen.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-3">Harmonie</h3>
            <p className="text-secondary-foreground/70 leading-relaxed">
              Bringe Körper, Geist und Seele wieder in Einklang für inneren Frieden.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-3">Lebensfreude</h3>
            <p className="text-secondary-foreground/70 leading-relaxed">
              Entdecke wieder die Freude am Leben und an den kleinen Momenten.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
