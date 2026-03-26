import Image from "next/image";
import { getProductByIdentifier } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ granted?: string }>;
};

export default async function ViewerPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  const granted = query.granted === "1";
  const { product, viewerImages } = await getProductByIdentifier(slug);

  if (!granted) {
    return (
      <section className="mx-auto w-full max-w-4xl px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-white/55">Reader Access</p>
        <h1 className="mt-4 font-serif text-4xl text-white">접근 권한이 필요합니다.</h1>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16 lg:py-20">
      <h1 className="font-serif text-4xl text-white">{product?.title ?? "Magazine Viewer"}</h1>
      <div className="mt-10 space-y-8">
        {(viewerImages.length ? viewerImages : []).map((image) => (
          <div key={image.id} className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={image.image_url}
              alt="viewer image"
              fill
              className="object-cover grayscale"
            />
          </div>
        ))}
        {!viewerImages.length ? (
          <p className="text-sm text-white/60">
            아직 등록된 뷰어 이미지가 없습니다. 관리자 페이지에서 추가하세요.
          </p>
        ) : null}
      </div>
    </section>
  );
}
