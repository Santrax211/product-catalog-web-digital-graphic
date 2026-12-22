import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCatalog } from "@/components/product-catalog"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import type { Product, Category } from "@/lib/types"

// Change this to your actual WhatsApp number (with country code, no + or spaces)
const WHATSAPP_NUMBER = "51930545985"

export const runtime = 'edge'

export default async function HomePage() {
  const supabase = await createClient()
  if (!supabase) throw new Error("Supabase client not initialized")

  const { data: products } = await supabase
    .from("products")
    .select("*, categories(id, nombre)")
    .order("created_at", { ascending: false })

  const { data: categories } = await supabase.from("categories").select("*").order("nombre")

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="border-b border-foreground">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
            <h1 className="display text-balance text-5xl md:text-8xl">
              Repuestos para impresoras de gran formato
            </h1>
            <div className="mt-8 flex flex-col gap-4 md:mt-10 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                Cabezales, encoders, bombas y más, importados de China. Elige un producto y solicita la cotización por
                WhatsApp.
              </p>
              <p className="border-t-2 border-signal pt-2 text-sm tabular-nums text-muted-foreground md:min-w-56">
                <span className="font-bold text-foreground">{products?.length ?? 0}</span> productos en{" "}
                <span className="font-bold text-foreground">{categories?.length ?? 0}</span> categorías
              </p>
            </div>
          </div>
        </section>
        <section className="py-10 md:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ProductCatalog
              products={(products as Product[]) || []}
              categories={(categories as Category[]) || []}
              whatsappNumber={WHATSAPP_NUMBER}
            />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp phoneNumber={WHATSAPP_NUMBER} />
    </div>
  )
}