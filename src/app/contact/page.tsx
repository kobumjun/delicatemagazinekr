import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-[1300px] px-6 py-16 lg:px-12 lg:py-24">
      <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">Contact</p>
      <h1 className="mt-4 max-w-3xl font-serif text-5xl tracking-[0.03em] text-white">
        브랜드 협업 및 문의
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
        프로젝트 제안, 제휴, 인터뷰 요청을 남겨주시면 검토 후 회신드립니다.
      </p>
      <ContactForm />
    </section>
  );
}
