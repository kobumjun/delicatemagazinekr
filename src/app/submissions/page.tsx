export default function SubmissionsPage() {
  return (
    <section className="mx-auto w-full max-w-[1300px] px-6 py-20 lg:px-12 lg:py-28">
      <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">Submissions</p>
      <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-[1.2] tracking-[0.03em] text-white md:text-5xl">
        모델, 포토그래퍼, 스타일리스트, 라이터를 위한 제출 안내.
      </h1>
      <div className="mt-14 grid gap-8 border-t border-white/20 pt-10 md:grid-cols-2">
        <p className="text-sm leading-7 text-white/68">
          DELICATE는 시즌별 이슈와 에디토리얼에 참여할 크리에이터를 상시 모집합니다.
          포트폴리오 링크, 소개, 협업 희망 분야를 정리해 보내주세요.
        </p>
        <div className="space-y-5 text-sm text-white/70">
          <p>• 제출 이메일: submissions@delicate-magazine.kr</p>
          <p>• 첨부: PDF 또는 포트폴리오 URL</p>
          <p>• 회신: 검토 후 순차적으로 안내</p>
        </div>
      </div>
    </section>
  );
}
