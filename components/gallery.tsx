"use client"

const images = [
  {
    id: 1,
    src: "/images/1.jpg",
    title: "Variedad de Sabores",
    caption: "Descubrí nuestra amplia selección de helados artesanales",
  },
  {
    id: 2,
    src: "/images/2.jpg",
    title: "Calidad Premium",
    caption: "Elaborados con los mejores ingredientes",
  },
  {
    id: 3,
    src: "/images/3.jpg",
    title: "Sabores Únicos",
    caption: "Nutella, Turrón Turco y muchos más",
  },
  {
    id: 4,
    src: "/images/4.jpg",
    title: "Experiencia Gizeh",
    caption: "Momentos de felicidad en cada bocado",
  },
  {
    id: 5,
    src: "/images/5.jpg",
    title: "Tradición Artesanal",
    caption: "Más de 40 años de excelencia",
  },
  {
    id: 6,
    src: "/images/6.jpg",
    title: "Para Compartir",
    caption: "Helados que crean momentos inolvidables",
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary tracking-widest uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
            Galería
          </span>
          <h2 className="font-bold text-4xl md:text-5xl mt-6 text-foreground">Descubrí Nuestros Helados</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Una muestra de la calidad y variedad que nos caracteriza desde 1979
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative bg-card rounded-2xl overflow-hidden aspect-square shadow-lg hover:shadow-2xl transition-all border border-border hover:border-primary/30"
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white mb-2">{image.title}</h3>
                <p className="text-sm text-white/90">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
