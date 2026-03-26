import Link from "next/link";

type Props = {
  searchParams: Promise<{ productId?: string }>;
};

export default async function MockCheckoutPage({ searchParams }: Props) {
  const query = await searchParams;
  const productId = query.productId ?? "";

  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-white/55">Mock Checkout</p>
      <h1 className="mt-4 font-serif text-4xl text-white">결제 연동 전 테스트 플로우</h1>
      <p className="mt-6 text-sm text-white/65">
        PG 미연동 단계이므로 데모 결제 완료 후 뷰어 접근 링크를 제공합니다.
      </p>
      <Link
        href={`/viewer/${productId}?granted=1`}
        className="mt-10 inline-flex h-11 items-center border border-white/45 px-8 text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black"
      >
        Complete mock payment
      </Link>
    </section>
  );
}
