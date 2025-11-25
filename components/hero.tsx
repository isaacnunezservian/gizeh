"use client"

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(/images/demo.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
        <div className="mb-6 inline-block">
          <span className="text-sm font-semibold text-primary tracking-widest uppercase bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm">
            Desde 1979
          </span>
        </div>

        <h1 className="font-bold text-5xl md:text-7xl mb-6 text-white text-balance drop-shadow-2xl">
          Heladerías Gizeh
        </h1>

        <p className="text-2xl md:text-3xl text-primary font-semibold mb-6 drop-shadow-lg">
          Sabores que perduran
        </p>

        <p className="text-lg md:text-xl text-white/95 mb-12 max-w-2xl mx-auto text-pretty leading-relaxed drop-shadow-lg">
          Cremas heladas artesanales de calidad excepcional. Más de 40 años creando momentos de felicidad en Loma Hermosa, San Martín.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection("menu")}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:scale-105 transition-all shadow-xl hover:shadow-2xl"
          >
            Ver Sabores
          </button>
          <button
            onClick={() => scrollToSection("gallery")}
            className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            Explorá la Galería
          </button>
        </div>
      </div>
    </section>
  )
}
