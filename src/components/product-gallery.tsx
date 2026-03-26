"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product, ProductImage } from "@/types";

type Props = {
  product: Product;
  detailImages: ProductImage[];
};

export function ProductGallery({ product, detailImages }: Props) {
  const gallery = detailImages.map((image) => image.image_url);
  if (product.hero_image_url) gallery.unshift(product.hero_image_url);
  if (product.cover_image_url) gallery.push(product.cover_image_url);
  const images = Array.from(new Set(gallery)).length
    ? Array.from(new Set(gallery))
    : ["https://placehold.co/1000x1400"];

  const [current, setCurrent] = useState(images[0]);

  return (
    <div className="grid gap-8 lg:grid-cols-[100px_1fr]">
      <div className="order-2 flex gap-3 lg:order-1 lg:flex-col">
        {images.slice(0, 6).map((url) => (
          <button
            key={url}
            onClick={() => setCurrent(url)}
            className="relative aspect-[3/4] w-16 overflow-hidden border border-white/20 lg:w-full"
          >
            <Image src={url} alt={product.title} fill className="object-cover grayscale" />
          </button>
        ))}
      </div>
      <div className="order-1 relative aspect-[3/4] overflow-hidden lg:order-2">
        <Image src={current} alt={product.title} fill className="object-cover grayscale" />
      </div>
    </div>
  );
}
