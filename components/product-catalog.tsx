"use client"

import { useState, useMemo } from "react"
import type { Product, Category } from "@/lib/types"
import { CategoryFilter } from "./category-filter"
import { ProductCard } from "./product-card"
import { ProductDetailModal } from "./product-detail-modal"

interface ProductCatalogProps {
  products: Product[]
  categories: Category[]
  whatsappNumber: string
}

// Quita tildes y pasa a minúsculas: "Bomba" == "bomba" == "BÓMBA"
const normalize = (value: string | null | undefined) =>
  (value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

export function ProductCatalog({ products, categories, whatsappNumber }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [query, setQuery] = useState("")

  const counts = useMemo(() => {
    const acc: Record<number, number> = {}
    for (const product of products) {
      if (product.categoria_id !== null) acc[product.categoria_id] = (acc[product.categoria_id] ?? 0) + 1
    }
    return acc
  }, [products])

  const filteredProducts = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean)
    return products.filter((product) => {
      if (selectedCategory !== null && product.categoria_id !== selectedCategory) return false
      if (terms.length === 0) return true
      const haystack = normalize(`${product.codigo_modelo} ${product.nombre} ${product.descripcion}`)
      return terms.every((term) => haystack.includes(term))
    })
  }, [products, selectedCategory, query])

  const hasFilters = query.trim() !== "" || selectedCategory !== null

  const clearFilters = () => {
    setQuery("")
    setSelectedCategory(null)
  }

  return (
    <>
      <div className="mb-6">
        <label htmlFor="buscar-producto" className="sr-only">
          Buscar por código, nombre o descripción
        </label>
        <input
          id="buscar-producto"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por código o nombre: A04, I3200, encoder"
          autoComplete="off"
          className="w-full border border-foreground bg-background px-4 py-3.5 text-base placeholder:text-muted-foreground md:text-lg"
        />
      </div>
      <div className="mb-3">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          counts={counts}
          total={products.length}
        />
      </div>
      <p className="mb-8 text-sm tabular-nums text-muted-foreground" aria-live="polite">
        {filteredProducts.length === products.length
          ? `${products.length} productos`
          : `${filteredProducts.length} de ${products.length} productos`}
      </p>
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-start justify-center border border-border py-14 pl-6 pr-4 md:pl-10">
          <p className="text-lg font-semibold">Sin resultados</p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Prueba con otro código o con una palabra más corta. Si no lo encuentras, escríbenos y lo buscamos por ti.
          </p>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="mt-4 text-sm font-medium underline decoration-signal decoration-2 underline-offset-4"
            >
              Quitar filtros
            </button>
          )}
        </div>
      ) : (
        <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetail={setSelectedProduct}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>
      )}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        whatsappNumber={whatsappNumber}
      />
    </>
  )
}