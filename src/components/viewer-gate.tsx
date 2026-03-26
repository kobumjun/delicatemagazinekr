import Link from "next/link";

type Props = {
  slug: string;
  hasAccess: boolean;
};

export function ViewerGate({ slug, hasAccess }: Props) {
  if (hasAccess) {
    return (
      <Link
        href={`/viewer/${slug}?granted=1`}
        className="inline-flex h-11 items-center border border-white/45 px-6 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
      >
        Open Reader
      </Link>
    );
  }

  return (
    <p className="text-xs tracking-[0.08em] text-white/60">
      결제 완료 사용자에게만 뷰어 접근이 허용됩니다.
    </p>
  );
}
