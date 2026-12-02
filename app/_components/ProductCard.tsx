
"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { Product } from "../types"
import { useCartStore } from "../store/cartStore"
import { urlFor } from "@/lib/sanity"

const fmt = (n: number) => `₦${n.toLocaleString()}`

export default function ProductCard({
  product,
  category,
}: {
  product: Product
  category?: string
}) {
  const [added, setAdded] = useState(false)

  const addItem = useCartStore((s) => s.addItem)
  const cartItem = useCartStore((s) =>
    s.items.find((item) => item._id === product._id)
  )

  const stock = Math.max(0, Number(product.stock ?? 0))
  const available = product.inStock !== false && stock > 0
  const reachedLimit = (cartItem?.qty ?? 0) >= stock

  const productHref = `/shop/${product.slug.current}${
    category && category !== "All"
      ? `?category=${encodeURIComponent(category)}`
      : ""
  }`

  const handleAdd = () => {
    if (!available || reachedLimit) return

    addItem({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug.current,
      stock,
    })

    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  const imageUrl = product.image
    ? urlFor(product.image)
        .width(500)
        .height(625)
        .fit("crop")
        .auto("format")
        .quality(75)
        .url()
    : null

  return (
    <article
      className={`group relative min-w-0 transition-transform duration-200 ${
        available ? "active:scale-[0.98]" : ""
      }`}
    >
      <div className="rounded-2xl bg-[#14111B] p-1.5 ring-1 ring-white/[0.07] transition-all duration-300 sm:group-hover:-translate-y-1 sm:group-hover:ring-[#C4B5FD]/40 sm:group-hover:shadow-[0_18px_40px_-18px_rgba(124,58,237,0.55)]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#1B1724]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 20vw"
              quality={75}
              className={`object-cover transition-transform duration-700 ease-out ${
                available
                  ? "sm:group-hover:scale-[1.07]"
                  : "opacity-50 grayscale"
              }`}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-3xl italic text-[#C4B5FD]/30">
                Z.
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {product.category && (
            <span className="absolute left-2 top-2 max-w-[70%] truncate rounded-full bg-black/45 px-2 py-1 text-[8px] uppercase tracking-[1.5px] text-white/90 backdrop-blur-md">
              {product.category}
            </span>
          )}

          <span
            className={`absolute bottom-2 left-2 rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider backdrop-blur-md ${
              !available
                ? "border-white/20 bg-black/70 text-white/60"
                : stock <= 3
                  ? "border-amber-400/30 bg-black/70 text-amber-300"
                  : "border-emerald-400/30 bg-black/70 text-emerald-300"
            }`}
          >
            {!available
              ? "Out of Stock"
              : stock === 1
                ? "1 Left"
                : `${stock} Available`}
          </span>

          {available && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleAdd}
              disabled={reachedLimit}
              aria-label={`Add ${product.name} to cart`}
              title={
                reachedLimit
                  ? "You've added all available stock"
                  : "Add to cart"
              }
              className={`absolute bottom-2 right-2 z-20 h-8 w-8 rounded-full text-base font-medium text-[#100C18] shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-all duration-300 after:absolute after:-inset-2 after:content-[''] active:scale-90 sm:hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40 ${
                added || reachedLimit
                  ? "bg-emerald-400 hover:bg-emerald-400"
                  : "bg-[#C4B5FD] hover:bg-white"
              }`}
            >
              {added || reachedLimit ? "✓" : "+"}
            </Button>
          )}
        </div>

        <div className="px-1.5 pb-1.5 pt-2.5">
          <h3
            className={`min-h-[2.5em] font-serif text-[13px] leading-snug transition-colors sm:min-h-0 sm:text-[14px] ${
              available
                ? "text-white/90 sm:group-hover:text-[#D6C8FF]"
                : "text-white/50"
            }`}
          >
            {available ? (
              <Link
                href={productHref}
                className="line-clamp-2 no-underline after:absolute after:inset-0 after:z-10 sm:line-clamp-1"
              >
                {product.name}
              </Link>
            ) : (
              <span className="line-clamp-2 sm:line-clamp-1">
                {product.name}
              </span>
            )}
          </h3>

          <p className="mt-0.5 text-[12px] font-medium text-[#C4B5FD]">
            {fmt(product.price)}
          </p>
        </div>
      </div>
    </article>
  )
}
