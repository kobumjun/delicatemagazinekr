import { NextResponse } from "next/server";
import { Resend } from "resend";
import { env } from "@/lib/env";

export async function POST() {
  if (!env.resendApiKey || !env.resendFromEmail) {
    return NextResponse.json(
      { message: "Resend 환경변수가 설정되지 않았습니다." },
      { status: 400 },
    );
  }

  const resend = new Resend(env.resendApiKey);
  await resend.emails.send({
    from: env.resendFromEmail,
    to: ["test@example.com"],
    subject: "DELICATE Newsletter Test",
    html: "<p>뉴스레터 자동 발송 구조 테스트 메일입니다.</p>",
  });

  return NextResponse.json({ message: "테스트 발송 요청이 완료되었습니다." });
}
