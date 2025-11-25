"use client"

import { Heart, Sparkles, Users } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Calidad Artesanal",
    description: "Cada helado es elaborado con dedicación y los mejores ingredientes, manteniendo nuestra receta tradicional desde 1979.",
  },
  {
    icon: Sparkles,
    title: "Innovación",
    description: "Combinamos tradición con creatividad, ofreciendo sabores únicos como Nutella y Turrón Turco que sorprenden.",
  },
  {
    icon: Users,
    title: "Tradición Familiar",
    description: "Fundada por Don Salvador Bonanno, continuamos el legado familiar de brindar momentos de felicidad.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary tracking-widest uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
            Nuestra Historia
          </span>
          <h2 className="font-bold text-4xl md:text-5xl mt-6 text-foreground">
            Más de 40 años de tradición
          </h2>
        </div>

        {/* Images Grid with Text */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src="/images/about.jpg" 
              alt="Interior de Heladerías Gizeh mostrando variedades de helados artesanales"
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div className="text-white">
                <h3 className="text-2xl font-bold mb-2">Sabores Auténticos</h3>
                <p className="text-white/90">Cremas heladas que han conquistado generaciones</p>
              </div>
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src="/images/about-2.jpg" 
              alt="Helados artesanales de Gizeh en presentación premium"
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div className="text-white">
                <h3 className="text-2xl font-bold mb-2">Calidad Excepcional</h3>
                <p className="text-white/90">Cada detalle importa en nuestra elaboración</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Nuestra Misión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Crear momentos de felicidad y satisfacción a través de nuestras cremas heladas artesanales, comprometidos con la calidad y el servicio excepcional.
            </p>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Nuestra Visión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser la heladería artesanal de referencia en la región, innovando constantemente para ofrecer los sabores más auténticos y deliciosos, mientras seguimos honrando nuestra tradición de excelencia desde 1979.
            </p>
          </div>
        </div>

        {/* About Text */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/10 p-8 md:p-12 rounded-2xl mb-16 border border-primary/20">
          <p className="text-lg text-foreground max-w-4xl mx-auto text-center leading-relaxed">
            <span className="font-bold text-primary">Heladerías Gizeh</span>, desde 1979, ofrece cremas heladas artesanales de calidad excepcional en <span className="font-semibold">Loma Hermosa, San Martín, Bs. As.</span> Fundada por Don Salvador Bonanno, nos hemos adaptado a las necesidades de nuestros clientes, manteniendo nuestro sabor característico. Con una amplia variedad de sabores que incluyen delicias como <span className="font-semibold">Nutella y Turrón Turco</span>, continuamos brindando experiencias deliciosas con un servicio ágil y atenciones modernas, como el pago con QR y envíos a domicilio.
          </p>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Nuestros Valores</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="p-8 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all hover:shadow-lg group"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold mb-3 text-foreground">{value.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
