import { Award, Shield, Users } from "lucide-react"

const team = [
  {
    name: "Dr. Elena Sommer",
    role: "Gründerin & Leiterin",
    description: "Über 15 Jahre Erfahrung in der Energiearbeit und ganzheitlichen Begleitung.",
    image: "/team/elena.jpg"
  },
  {
    name: "Markus Lichtenberg",
    role: "Senior Energieberater",
    description: "Spezialist für individuelle Lichtenergie-Übertragungen mit persönlicher Abstimmung.",
    image: "/team/markus.jpg"
  },
  {
    name: "Sarah Goldstein",
    role: "Beraterin & Begleitung",
    description: "Einfühlsame Betreuung und nachhaltige Begleitung auf deinem Weg.",
    image: "/team/sarah.jpg"
  }
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80">Unser Team</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-6 text-balance">
            Professionelle Begleitung mit Herz
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Unser erfahrenes Team arbeitet individuell mit jedem Klienten. 
            Jede Lichtenergie-Übertragung wird persönlich auf deine Situation abgestimmt.
          </p>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-muted border border-border">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-foreground">Vertraulich & Seriös</span>
          </div>
          <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-muted border border-border">
            <Award className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-foreground">Zertifizierte Methodik</span>
          </div>
          <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-muted border border-border">
            <Users className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-foreground">Über 2.000 zufriedene Klienten</span>
          </div>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Placeholder avatar */}
              <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-6 overflow-hidden flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                  <span className="text-3xl font-semibold text-primary/70">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-card-foreground text-center mb-1">
                {member.name}
              </h3>
              <p className="text-sm text-primary text-center mb-4">{member.role}</p>
              <p className="text-muted-foreground text-center leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional trust text */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Jede Lichtenergie-Sitzung wird mit höchster Sorgfalt und professioneller 
            Diskretion durchgeführt. Wir arbeiten ausschließlich nach bewährten Methoden 
            und stimmen jede Übertragung individuell auf deine persönlichen Bedürfnisse ab.
          </p>
        </div>
      </div>
    </section>
  )
}
