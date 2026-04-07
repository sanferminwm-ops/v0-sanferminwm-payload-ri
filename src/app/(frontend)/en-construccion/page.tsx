import type { Metadata } from 'next'
import { Construction, Mail } from 'lucide-react'
import React from 'react'

export const metadata: Metadata = {
  title: 'En Construccion',
  description: 'Estamos trabajando en algo nuevo. Vuelve pronto.',
}

export default function EnConstruccionPage() {
  return (
    <main className="flex-1 flex items-center justify-center py-20 px-4">
      <div className="container max-w-2xl text-center">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="size-24 rounded-full bg-muted flex items-center justify-center">
              <Construction className="size-12 text-muted-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 size-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">!</span>
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
          Sitio en construccion
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg mx-auto text-pretty">
          Estamos trabajando duro para traerte algo increible. Vuelve pronto para descubrir las
          novedades.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="size-2 rounded-full bg-warning animate-pulse" />
            <span>Desarrollo en progreso</span>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-sm text-muted-foreground mb-4">
            Mientras tanto, puedes contactarnos en:
          </p>
          <a
            href="mailto:contacto@ejemplo.com"
            className="inline-flex items-center gap-2 text-primary hover:underline underline-offset-4 transition-colors"
          >
            <Mail className="size-4" />
            <span>contacto@ejemplo.com</span>
          </a>
        </div>
      </div>
    </main>
  )
}
