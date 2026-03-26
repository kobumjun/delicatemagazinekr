import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/data";

export default async function MagazinePage() {
  const products = await getProducts("magazine");

  return (
    <section className="mx-auto w-full max-w-[1300px] px-6 py-16 lg:px-12 lg:py-24">
      <h1 className="font-serif text-5xl tracking-[0.04em] text-white">Magazine</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">
        단순 상품 목록이 아닌, 이슈 단위의 편집 컬렉션으로 구성된 매거진 셀렉션입니다.
      </p>
      <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Link key={product.id} href={`/magazine/${product.slug}`} className="group">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={product.cover_image_url ?? "https://placehold.co/600x800"}
                alt={product.title}
                fill
                className="object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-white/80">
              {product.title}
            </p>
            <p className="mt-1 text-xs text-white/60">
              {product.price.toLocaleString("ko-KR")}원
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
