"use client"

import { IceCreamCone, Sparkles, Heart } from "lucide-react"

const menuItems = [
  {
    category: "Sabores Clásicos",
    icon: Heart,
    items: [
      { name: "Dulce de Leche", description: "El favorito argentino de siempre" },
      { name: "Chocolate Amargo", description: "Intenso y cremoso" },
      { name: "Frutilla a la Crema", description: "Fresco y delicado" },
      { name: "Limón", description: "Refrescante y natural" },
    ],
  },
  {
    category: "Sabores Especiales",
    icon: Sparkles,
    items: [
      { name: "Nutella", description: "Cremoso con avellanas y cacao" },
      { name: "Turrón Turco", description: "Nuestra especialidad única" },
      { name: "Maracuyá", description: "Tropical y exótico" },
      { name: "Tiramisú", description: "Café y mascarpone italiano" },
    ],
  },
  {
    category: "Sabores Premium",
    icon: IceCreamCone,
    items: [
      { name: "Pistacho", description: "Con pistachos selectos" },
      { name: "Frutos del Bosque", description: "Mezcla de berries premium" },
      { name: "Cheesecake de Arándanos", description: "Suave y sofisticado" },
      { name: "Brownie con Nuez", description: "Intenso chocolate con nueces" },
    ],
  },
]

export default function Menu() {
  return (
    <section id="menu" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary tracking-widest uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
            Nuestros Sabores
          </span>
          <h2 className="font-bold text-4xl md:text-5xl mt-6 text-foreground">Descubrí la Variedad</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Más de 30 sabores artesanales elaborados con ingredientes de primera calidad
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {menuItems.map((section) => {
            const Icon = section.icon
            return (
              <div 
                key={section.category}
                className="bg-card rounded-2xl p-8 border border-border hover:border-primary/40 transition-all shadow-lg hover:shadow-xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{section.category}</h3>
                </div>
                <div className="space-y-4">
                  {section.items.map((item) => (
                    <div key={item.name} className="border-l-2 border-primary/30 pl-4 py-2 hover:border-primary transition-colors">
                      <h4 className="text-lg font-semibold text-foreground">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-secondary/20 border border-primary/30 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">¿Buscás algo especial?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Ofrecemos helados para fiestas, eventos y celebraciones. Consulta por nuestros sabores de temporada y promociones especiales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:scale-105 transition-transform shadow-lg">
              Consultar Precios
            </button>
            <button className="px-8 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/5 transition-colors">
              Pedí a Domicilio
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
