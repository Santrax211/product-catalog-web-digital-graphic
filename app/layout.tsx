import type React from "react"
import type { Metadata } from "next"
import { Archivo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Archivo es una variable font con eje de ancho (wdth): permite titulares
// condensados tipo rotulación industrial y texto de lectura en ancho normal,
// todo con una sola familia.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Digital Graphic Corporation | Repuestos para impresoras de gran formato",
  description:
    "Catálogo de cabezales, encoders, bombas, filtros y estaciones de sellado importados de China. Solicite su cotización por WhatsApp.",
  generator: "Santrax211",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={archivo.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}