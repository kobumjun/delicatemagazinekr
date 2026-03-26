"use client";

import { useState } from "react";

export function AdminDashboard() {
  const [notice, setNotice] = useState("");

  const callJsonApi = async (url: string, payload: Record<string, unknown>) => {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await response.json()) as { message?: string };
    setNotice(json.message ?? (response.ok ? "저장되었습니다." : "실패했습니다."));
  };

  const handleProductSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const response = await fetch("/api/admin/product", {
      method: "POST",
      body: formData,
    });
    const json = (await response.json()) as { message?: string };
    setNotice(json.message ?? (response.ok ? "저장되었습니다." : "실패했습니다."));
    if (response.ok) form.reset();
  };

  return (
    <div className="space-y-16">
      <section className="border border-white/20 p-6">
        <h3 className="font-serif text-2xl text-white">상품 등록</h3>
        <form onSubmit={handleProductSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <input name="title" placeholder="제목" className="admin-input" required />
          <input name="price" type="number" placeholder="가격" className="admin-input" required />
          <input
            name="slug"
            placeholder="slug (선택, 비우면 자동 생성)"
            className="admin-input md:col-span-2"
          />
          <input
            name="images"
            type="file"
            multiple
            accept="image/*"
            className="admin-input md:col-span-2 pt-2"
            required
          />
          <button
            type="submit"
            className="mt-2 h-10 border border-white/40 px-5 text-[11px] uppercase tracking-[0.2em] md:col-span-2"
          >
            Save Product
          </button>
        </form>
      </section>

      <section className="border border-white/20 p-6">
        <h3 className="font-serif text-2xl text-white">SNS 링크 설정</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input id="instagram" placeholder="Instagram URL" className="admin-input" />
          <input id="facebook" placeholder="Facebook URL" className="admin-input" />
        </div>
        <button
          className="mt-5 h-10 border border-white/40 px-5 text-[11px] uppercase tracking-[0.2em]"
          onClick={() =>
            callJsonApi("/api/admin/settings", {
              instagram_url: (document.getElementById("instagram") as HTMLInputElement)
                .value,
              facebook_url: (document.getElementById("facebook") as HTMLInputElement).value,
            })
          }
        >
          Save Settings
        </button>
      </section>
      {notice ? <p className="text-xs text-white/65">{notice}</p> : null}
    </div>
  );
}
