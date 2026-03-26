import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

type Props = {
  title: string;
  products: Product[];
};

export function ProductRail({ title, products }: Props) {
  return (
    <section className="bg-[#0a0a0a] py-24">
      <div className="mx-auto w-full max-w-[1300px] px-6 lg:px-12">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="font-serif text-4xl tracking-[0.04em] text-white md:text-5xl">
            {title}
          </h2>
          <Link
            href="/magazine"
            className="text-[11px] uppercase tracking-[0.23em] text-white/70 hover:text-white"
          >
            View all
          </Link>
        </div>
        {products.length ? (
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {products.slice(0, 6).map((product) => (
              <Link
                key={product.id}
                href={`/magazine/${product.slug}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={product.cover_image_url ?? "https://placehold.co/600x800"}
                    alt={product.title}
                    fill
                    className="object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                  />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/80">
                  {product.title}
                </p>
                <p className="mt-2 text-xs text-white/60">
                  {product.price.toLocaleString("ko-KR")}원
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border-t border-white/20 py-10 text-xs uppercase tracking-[0.16em] text-white/45">
            No issues yet
          </div>
        )}
      </div>
    </section>
  );
}
