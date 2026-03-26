import { notFound } from "next/navigation";
import { BuyButton } from "@/components/buy-button";
import { ProductGallery } from "@/components/product-gallery";
import { ViewerGate } from "@/components/viewer-gate";
import { getProductBySlug } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function MagazineDetailPage({ params }: Props) {
  const { slug } = await params;
  const { product, detailImages } = await getProductBySlug(slug);
  if (!product) return notFound();

  return (
    <section className="mx-auto w-full max-w-[1300px] px-6 py-12 lg:px-12 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <ProductGallery product={product} detailImages={detailImages} />
        <div className="border-l border-white/20 pl-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Issue</p>
          <h1 className="mt-3 font-serif text-4xl tracking-[0.03em] text-white">
            {product.title}
          </h1>
          <p className="mt-4 text-sm text-white/60">{product.subtitle}</p>
          <p className="mt-10 text-xs uppercase tracking-[0.2em] text-white/55">Price</p>
          <p className="mt-2 text-xl text-white">{product.price.toLocaleString("ko-KR")}원</p>
          <p className="mt-8 max-w-md text-sm leading-7 text-white/70">{product.description}</p>
          <div className="mt-10">
            <BuyButton productSlug={product.slug} />
          </div>
          <div className="mt-6">
            <ViewerGate slug={slug} hasAccess={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
