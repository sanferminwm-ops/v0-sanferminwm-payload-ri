import { Construction, ArrowRight } from "lucide-react"

export default function UnderConstructionPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground px-6">
      {/* Animated background grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        {/* Icon */}
        <div className="mb-8 p-4 rounded-2xl bg-secondary/50 border border-border">
          <Construction className="w-12 h-12 text-muted-foreground" strokeWidth={1.5} />
        </div>

        {/* Badge */}
        <div className="mb-6 px-4 py-1.5 rounded-full bg-secondary/50 border border-border text-sm text-muted-foreground">
          Sitio en desarrollo
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
          Estamos construyendo algo increible
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed text-pretty">
          Nuestro sitio web esta actualmente en desarrollo. 
          Estamos trabajando para ofrecerte la mejor experiencia posible. 
          Vuelve pronto.
        </p>

        {/* Progress indicator */}
        <div className="w-full max-w-md mb-12">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
            <span>Progreso</span>
            <span>En desarrollo</span>
          </div>
          <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-primary rounded-full animate-pulse" />
          </div>
        </div>

        {/* CTA */}
        <a
          href="mailto:contacto@ejemplo.com"
          className="group flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium transition-all hover:bg-primary/90"
        >
          Contactanos
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-8 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Tu Empresa. Todos los derechos reservados.</p>
      </footer>
    </main>
  )
}
