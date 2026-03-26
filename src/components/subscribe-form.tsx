"use client";

import { useState } from "react";

export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<string>("");

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("");

    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, agreed }),
    });
    const payload = (await response.json()) as { message?: string };
    setStatus(payload.message ?? (response.ok ? "등록되었습니다." : "실패했습니다."));
    if (response.ok) setEmail("");
  };

  return (
    <section className="mx-auto w-full max-w-[1300px] px-6 py-20 lg:px-12">
      <div className="grid gap-8 border-y border-white/20 py-14 md:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">
            Newsletter
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[0.03em] text-white">
            새로운 이슈와 셀렉션 소식을 가장 먼저 받아보세요.
          </h2>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="h-12 border-b border-white/35 bg-transparent text-sm tracking-[0.04em] text-white outline-none placeholder:text-white/35"
            required
          />
          <label className="flex items-center gap-2 text-xs tracking-[0.06em] text-white/70">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="size-4 border border-white/50 bg-transparent accent-white"
            />
            메일 전송 동의
          </label>
          <button
            type="submit"
            disabled={!agreed}
            className="h-11 border border-white/40 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
          >
            Subscribe
          </button>
          {status ? <p className="text-xs text-white/65">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}
