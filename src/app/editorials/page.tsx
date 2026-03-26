import Image from "next/image";

const mockEditorials = [
  {
    title: "STUDY OF LIGHT 01",
    image:
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80",
    text: "감정의 결을 따라가는 포토 스터디와 긴 호흡의 인터뷰.",
  },
  {
    title: "ARCHIVE / WHITE ROOM",
    image:
      "https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=1200&q=80",
    text: "흑백 중심의 에디토리얼 아카이브와 스타일 레퍼런스.",
  },
];

export default function EditorialsPage() {
  return (
    <section className="mx-auto w-full max-w-[1300px] px-6 py-16 lg:px-12 lg:py-24">
      <h1 className="font-serif text-5xl tracking-[0.04em] text-white">Editorials</h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
        커머스와 분리된 에디토리얼 큐레이션 영역입니다. 향후 관리자에서 콘텐츠를 등록할 수
        있도록 구조화되어 있습니다.
      </p>
      <div className="mt-14 space-y-16">
        {mockEditorials.map((item) => (
          <article key={item.title} className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={item.image} alt={item.title} fill className="object-cover grayscale" />
            </div>
            <div className="self-end border-l border-white/20 pl-6">
              <h2 className="font-serif text-3xl tracking-[0.03em] text-white">{item.title}</h2>
              <p className="mt-5 text-sm leading-7 text-white/70">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
