import { Mail, MapPin, Sun } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sun className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold">Lumina Lichtenergie</span>
            </div>
            <p className="text-background/70 leading-relaxed">
              Wir helfen Menschen dabei, ihre innere Lichtenergie zu aktivieren 
              und ein erfüllteres Leben zu führen.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <a href="#mission" className="text-background/70 hover:text-background transition-colors">
                  Unsere Mission
                </a>
              </li>
              <li>
                <a href="#team" className="text-background/70 hover:text-background transition-colors">
                  Das Team
                </a>
              </li>
              <li>
                <a href="#analyse" className="text-background/70 hover:text-background transition-colors">
                  Analyse starten
                </a>
              </li>
              <li>
                <a href="#angebot" className="text-background/70 hover:text-background transition-colors">
                  Angebot
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-background/70">
                <Mail className="w-4 h-4 text-primary" />
                <span>kontakt@lumina-lichtenergie.de</span>
              </li>
              <li className="flex items-start gap-2 text-background/70">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>München, Deutschland</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Lumina Lichtenergie. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-background/50 hover:text-background transition-colors">
              Impressum
            </a>
            <a href="#" className="text-background/50 hover:text-background transition-colors">
              Datenschutz
            </a>
            <a href="#" className="text-background/50 hover:text-background transition-colors">
              AGB
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
