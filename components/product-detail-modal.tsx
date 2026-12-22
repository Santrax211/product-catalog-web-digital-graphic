"use client"

import Image from "next/image"
import type { Product } from "@/lib/types"
import { useEffect, useRef } from "react"

interface ProductDetailModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
  whatsappNumber: string
}

export function ProductDetailModal({ product, isOpen, onClose, whatsappNumber }: ProductDetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen || !product) return null

  const whatsappMessage = encodeURIComponent(
    `Hola, me interesa solicitar cotización del producto:\n\n*${product.nombre}*\nCódigo: ${product.codigo_modelo}\n\n¿Podrían darme más información?`,
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <div role="dialog" aria-modal="true" aria-label={product.nombre} className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto border border-foreground bg-card">
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-foreground bg-background text-foreground transition-colors hover:bg-signal hover:border-signal"
          aria-label="Cerrar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square border-b border-border bg-muted md:border-b-0 md:border-r">
            <Image
              src={product.imagen_url || "/placeholder.svg?height=600&width=600"}
              alt={product.nombre}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col p-6 md:p-8">
            <p className="display text-7xl tabular-nums">{product.codigo_modelo}</p>
            <p className="mt-2 text-sm text-muted-foreground">{product.categories?.nombre || "Sin categoría"}</p>
            <h2 className="mt-6 text-xl font-bold leading-snug text-foreground">{product.nombre}</h2>
            <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{product.descripcion}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between bg-foreground px-5 py-3.5 text-sm font-medium text-background transition-colors hover:bg-signal hover:text-foreground"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Solicitar cotización
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}