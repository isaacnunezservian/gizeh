"use client"

import { MapPin, Phone, Clock, Mail, Instagram, Facebook, QrCode, Truck } from "lucide-react"

export default function Footer() {
  return (
    <footer id="footer" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/images/logo.png" 
                alt="Heladerías Gizeh Logo" 
                className="h-12 w-auto brightness-0 invert"
              />
            </div>
            <h3 className="font-bold text-lg text-primary mb-2">Heladerías Gizeh</h3>
            <p className="text-background/80 leading-relaxed">
              Desde 1979 creando momentos de felicidad con helados artesanales de calidad excepcional.
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Horarios</h4>
            <div className="space-y-3 text-background/80">
              <div className="flex items-start gap-2">
                <Clock size={18} className="mt-1 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-background">Martes a Domingos</p>
                  <p>Consultá nuestros horarios</p>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-sm text-background/70">Cerrado los lunes</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Contacto</h4>
            <div className="space-y-3 text-background/80">
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-primary" />
                <p>
                  Loma Hermosa, San Martín
                  <br />
                  Buenos Aires, Argentina
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-primary" />
                <p>Consultá por WhatsApp</p>
              </div>
            </div>
          </div>

          {/* Services & Social */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Servicios</h4>
            <div className="space-y-3 text-background/80 mb-6">
              <div className="flex items-center gap-2">
                <QrCode size={18} className="text-primary" />
                <p>Pagos con QR</p>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={18} className="text-primary" />
                <p>Envíos a domicilio</p>
              </div>
            </div>
            
            <h5 className="font-semibold mb-3 text-background">Seguinos</h5>
            <div className="flex gap-3">
              <button
                className="w-10 h-10 border-2 border-primary/50 rounded-full hover:bg-primary/20 transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <Instagram size={18} className="text-primary" />
              </button>
              <button
                className="w-10 h-10 border-2 border-primary/50 rounded-full hover:bg-primary/20 transition-colors flex items-center justify-center"
                aria-label="Facebook"
              >
                <Facebook size={18} className="text-primary" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60 text-sm">
          <p className="mb-2 text-primary font-semibold">"Sabores que perduran"</p>
          <p>&copy; 2025 Heladerías Gizeh. Más de 40 años de tradición artesanal.</p>
        </div>
      </div>
    </footer>
  )
}
