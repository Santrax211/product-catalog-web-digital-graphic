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
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:py-24 lg:px-8">
            <div className="md:col-span-8">
              <h1 className="text-balance text-4xl font-bold leading-[1.02] tracking-tighter md:text-7xl">
                Catálogo de maquinaria industrial
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                Equipos y repuestos importados de China. Elige un producto y solicita la cotización por WhatsApp.
              </p>
            </div>
            <dl className="flex gap-10 self-end md:col-span-4 md:justify-end">
              <div>
                <dd className="text-6xl font-bold leading-none tracking-tighter tabular-nums md:text-7xl">
                  {products?.length ?? 0}
                </dd>
                <dt className="mt-2 border-t-2 border-signal pt-2 text-sm text-muted-foreground">Productos</dt>
              </div>
              <div>
                <dd className="text-6xl font-bold leading-none tracking-tighter tabular-nums md:text-7xl">
                  {categories?.length ?? 0}
                </dd>
                <dt className="mt-2 border-t-2 border-signal pt-2 text-sm text-muted-foreground">Categorías</dt>
              </div>
            </dl>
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
