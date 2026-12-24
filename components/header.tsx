"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Drawer } from "vaul"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  // Cierra el menú si la pantalla pasa a tamaño de escritorio
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)")
    const close = () => desktop.matches && setIsOpen(false)
    desktop.addEventListener("change", close)
    return () => desktop.removeEventListener("change", close)
  }, [])

  // Las anclas se desplazan cuando el menú ya cerró y liberó el scroll
  const goTo = (e: React.MouseEvent, href: string) => {
    setIsOpen(false)
    if (!href.startsWith("#")) return
    e.preventDefault()
    setTimeout(() => {
      window.history.pushState(null, "", href)
      document.querySelector(href)?.scrollIntoView()
    }, 550)
  }

  const menuItems = [
    { href: "/", label: "Catálogo" },
    { href: "#categorias", label: "Categorías" },
    { href: "#contacto", label: "Contacto" },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-foreground bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center">
            <div className="relative h-10 w-32 sm:h-12 sm:w-48">
              <Image
                src="/placeholder-logo.png"
                alt="Digital Graphic Corporation Logo"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 640px) 128px, 192px"
              />
            </div>
          </Link>

          {/* Menú Desktop */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b-2 border-transparent py-1 text-sm font-medium text-foreground transition-colors hover:border-signal"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Botón Menú Mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
            <span className="sr-only">Abrir menú</span>
          </Button>
        </div>
      </header>

      {/* Menú móvil: se desliza desde la derecha y se cierra arrastrando */}
      <Drawer.Root open={isOpen} onOpenChange={setIsOpen} direction="right" autoFocus>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-50 bg-black/50" />
          <Drawer.Content
            aria-describedby={undefined}
            className="fixed bottom-0 right-0 top-0 z-50 w-64 border-l border-foreground bg-background"
          >
            <div className="flex items-center justify-between border-b p-4">
              <Drawer.Title className="text-lg font-bold">Menú</Drawer.Title>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar menú"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </Button>
            </div>
            <nav className="flex flex-col p-0">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => goTo(e, item.href)}
                  className="border-b border-border px-4 py-4 text-base font-medium transition-colors hover:bg-muted active:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </>
  )
}
