"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = (await response.json()) as { message?: string };
    setStatus(result.message ?? (response.ok ? "전송 완료" : "전송 실패"));
    if (response.ok) event.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-2xl space-y-8">
      <input
        name="name"
        placeholder="이름"
        className="h-12 w-full border-b border-white/35 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="이메일"
        className="h-12 w-full border-b border-white/35 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
        required
      />
      <textarea
        name="message"
        placeholder="메시지"
        rows={6}
        className="w-full border-b border-white/35 bg-transparent py-2 text-sm text-white outline-none placeholder:text-white/35"
        required
      />
      <button className="h-11 border border-white/40 px-8 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black">
        Send Message
      </button>
      {status ? <p className="text-xs text-white/65">{status}</p> : null}
    </form>
  );
}
