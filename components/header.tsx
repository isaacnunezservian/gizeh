"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const navigation = [
  { name: "Inicio", href: "#home" },
  { name: "Nosotros", href: "#about" },
  { name: "Galería", href: "#gallery" },
  { name: "Sabores", href: "#menu" },
  { name: "Contacto", href: "#footer" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (href: string) => {
    const id = href.substring(1)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-foreground border-b border-border">
      <nav className="flex items-center justify-between p-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <img 
            src="/images/logo.png" 
            alt="Heladerías Gizeh Logo" 
            className="h-12 w-auto"
          />
          <span className="font-bold text-xl text-primary">Heladerías Gizeh</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {item.name}
            </button>
          ))}
        </div>

        <button className="hidden md:inline-flex px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition-opacity shadow-md">
          Pedí Ya
        </button>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-primary">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border">
          <div className="flex flex-col gap-4 p-6">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-left text-sm font-medium hover:text-primary transition-colors"
              >
                {item.name}
              </button>
            ))}
            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition-opacity mt-4 shadow-md">
              Pedí Ya
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
