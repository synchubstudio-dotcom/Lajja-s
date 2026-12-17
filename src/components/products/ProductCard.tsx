"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { Star, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const selectedPack =
    product.packOptions?.[selectedPackIndex] ||
    product.packOptions?.[0] || {
      size: "Standard Pack",
      weightGrams: 250,
      price: product.price || 150,
      compareAtPrice: product.compareAtPrice,
      sku: product.sku || product.slug,
      inStock: product.inStock !== false,
    };
  const primaryImage =
    product.images?.find((img) => img.isPrimary) ||
    product.images?.[0] || {
      url: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Thepla_2.jpg",
      alt: product.name,
    };
  const discountPercent = calculateDiscount(selectedPack.price, selectedPack.compareAtPrice);

  const productUrl = `/${product.categorySlug}/${product.slug}/`;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    let signedIn = Boolean(isSignedIn);
    if (!isLoaded) {
      try {
        const res = await fetch("/api/auth/session");
        if (res.ok) {
          const data = await res.json();
          signedIn = Boolean(data?.user);
        }
      } catch {
        signedIn = false;
      }
    }

    if (!signedIn) {
      router.push(`/sign-in/?redirect_url=${encodeURIComponent(productUrl)}`);
      return;
    }

    addItem(product, selectedPack, 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-[18px] border border-[#0c6d0c] bg-[#fffdf9] shadow-sm transition-all duration-200 hover:border-[#9e8412] hover:bg-[#f7f2ea] hover:shadow-md">
      <Link href={productUrl} className="relative block aspect-[4/3] overflow-hidden bg-[#f1eee8]">
        <Image
          src={primaryImage.url}
          alt={primaryImage.alt}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

        {product.bestSeller && (
          <span className="absolute left-2.5 top-2.5 rounded-md bg-[#2a5d41] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
            Best Seller
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-wide text-[#5f5c58]">
            <span>{product.categoryName}</span>
            <div className="flex items-center gap-1 text-[#d7b16b]">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="font-bold text-[#2a2a2a]">{product.rating}</span>
            </div>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#1d1b1a]">
            <Link href={productUrl}>{product.name}</Link>
          </h3>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-[1.6rem] font-extrabold leading-none text-[#1f1d1a]">
                {formatPrice(selectedPack.price)}
              </span>
              {selectedPack.compareAtPrice && (
                <span className="text-xs text-[#857f7a] line-through">
                  {formatPrice(selectedPack.compareAtPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.inStock === false}
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#d8d0c5] bg-[#f7f4f0] px-3 py-2 text-[11px] font-bold text-[#1f5a3d] transition-all duration-200 hover:bg-[#edf5ee] hover:border-[#bfd2c6] disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={`Add ${product.name} to cart`}
          >
            {addedFeedback ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{product.inStock === false ? "Out of Stock" : "Add to Cart"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
