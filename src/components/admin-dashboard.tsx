"use client";

import { useState } from "react";

export function AdminDashboard() {
  const [notice, setNotice] = useState("");

  const callApi = async (url: string, payload: Record<string, unknown>) => {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await response.json()) as { message?: string };
    setNotice(json.message ?? (response.ok ? "저장되었습니다." : "실패했습니다."));
  };

  return (
    <div className="space-y-16">
      <section className="border border-white/20 p-6">
        <h3 className="font-serif text-2xl text-white">상품 등록</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input id="title" placeholder="제목" className="admin-input" />
          <input id="slug" placeholder="slug" className="admin-input" />
          <input id="price" placeholder="가격" className="admin-input" />
          <input
            id="category"
            placeholder="category: magazine/editorial"
            className="admin-input"
          />
          <input id="cover" placeholder="썸네일 URL" className="admin-input md:col-span-2" />
          <textarea id="description" placeholder="설명" className="admin-input md:col-span-2" />
        </div>
        <button
          className="mt-5 h-10 border border-white/40 px-5 text-[11px] uppercase tracking-[0.2em]"
          onClick={() =>
            callApi("/api/admin/product", {
              title: (document.getElementById("title") as HTMLInputElement).value,
              slug: (document.getElementById("slug") as HTMLInputElement).value,
              price: Number((document.getElementById("price") as HTMLInputElement).value),
              category: (document.getElementById("category") as HTMLInputElement).value,
              cover_image_url: (document.getElementById("cover") as HTMLInputElement).value,
              description: (document.getElementById("description") as HTMLInputElement).value,
            })
          }
        >
          Save Product
        </button>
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
            callApi("/api/admin/settings", {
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
