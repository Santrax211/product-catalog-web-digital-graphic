"use client"

import { cn } from "@/lib/utils"
import type { Category } from "@/lib/types"

interface CategoryFilterProps {
  categories: Category[]
  selectedCategory: number | null
  onSelectCategory: (categoryId: number | null) => void
  counts: Record<number, number>
  total: number
}

const base =
  "-mb-px -mr-px flex items-baseline gap-2 border px-4 py-2.5 text-sm font-medium press"
const on = "relative border-foreground bg-foreground text-background"
const off = "border-border bg-background text-foreground hover:border-signal hover:relative"

export function CategoryFilter({ categories, selectedCategory, onSelectCategory, counts, total }: CategoryFilterProps) {
  return (
    <div id="categorias" className="scroll-mt-20 flex flex-wrap pb-px pr-px" role="group" aria-label="Filtrar por categoría">
      <button
        onClick={() => onSelectCategory(null)}
        aria-pressed={selectedCategory === null}
        className={cn(base, selectedCategory === null ? on : off)}
      >
        Todos
        <span className="text-xs tabular-nums opacity-70">{total}</span>
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          aria-pressed={selectedCategory === category.id}
          className={cn(base, selectedCategory === category.id ? on : off)}
        >
          {category.nombre}
          <span className="text-xs tabular-nums opacity-70">{counts[category.id] ?? 0}</span>
        </button>
      ))}
    </div>
  )
}
