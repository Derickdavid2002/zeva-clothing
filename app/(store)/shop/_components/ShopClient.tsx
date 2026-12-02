
"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Product } from "../../../types"
import ProductCard from "../../../_components/ProductCard"
import { MdSearch } from "react-icons/md"

export default function ShopClient({
  products,
  categories,
}: {
  products: Product[]
  categories: string[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const categoryFromUrl = searchParams.get("category") || "All"

  const [activeCategory, setActiveCategory] = useState(categoryFromUrl)
  const [search, setSearch] = useState("")

  const categoryOptions = ["All", ...categories]

  useEffect(() => {
    setActiveCategory(categoryFromUrl)
  }, [categoryFromUrl])

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)

    router.replace(
      category === "All"
        ? "/shop"
        : `/shop?category=${encodeURIComponent(category)}`,
      { scroll: false }
    )
  }

  const filtered = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen w-full bg-[#060606] text-white">
      {/* Header */}
      <div
        className="relative w-full overflow-hidden border-b border-[#1e1e1e] py-12 sm:py-16 lg:py-20"
        style={{ background: "#0a0a0a" }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[200px] w-[500px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(ellipse, rgba(185,165,232,0.1), transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <p
            className="mb-3 text-[9px] font-semibold uppercase tracking-[4px] sm:text-[11px]"
            style={{
              color: "#B9A5E8",
              textShadow: "0 0 10px rgba(185,165,232,0.4)",
            }}
          >
            Browse
          </p>

          <h1 className="mb-6 font-serif text-3xl font-normal tracking-wide text-white sm:text-4xl lg:text-5xl">
            All Products
          </h1>

          {/* Search */}
          <div className="relative mb-6 max-w-md">
            <MdSearch
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-[#1e1e1e] bg-white/5 py-3 pl-11 pr-4 text-xs text-white outline-none transition-colors focus:border-[#B9A5E8]/40 sm:text-sm"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {categoryOptions.map((category) => {
              const active = activeCategory === category

              return (
                <Button
                  key={category}
                  type="button"
                  variant="ghost"
                  onClick={() => handleCategoryChange(category)}
                  className="h-auto rounded-full px-3 py-2 text-[9px] font-semibold uppercase tracking-wide transition-all duration-200 hover:opacity-90 sm:px-5 sm:text-xs"
                  style={{
                    background: active ? "#B9A5E8" : "transparent",
                    color: active ? "#100C18" : "rgba(255,255,255,0.5)",
                    border: active
                      ? "1px solid #B9A5E8"
                      : "1px solid #29242F",
                    boxShadow: active
                      ? "0 0 15px rgba(185,165,232,0.2)"
                      : "none",
                  }}
                >
                  {category}
                </Button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-3 py-9 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#1e1e1e] bg-white/5">
              <MdSearch size={28} className="text-white/20" />
            </div>

            <p className="text-sm text-white/30">
              No products found. Try a different category or search term.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-5 text-[11px] text-white/30 sm:mb-8 sm:text-sm">
              Showing{" "}
              <span className="font-semibold text-[#B9A5E8]">
                {filtered.length}
              </span>{" "}
              product{filtered.length !== 1 ? "s" : ""}
            </p>

            <div className="grid grid-cols-2 gap-x-2.5 gap-y-5 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  category={activeCategory}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
