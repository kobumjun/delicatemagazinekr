import { AdminDashboard } from "@/components/admin-dashboard";
import { createPublicSupabase } from "@/lib/supabase";

export default async function AdminPage() {
  const supabase = createPublicSupabase();
  const subscribers = supabase
    ? ((await supabase
        .from("subscribers")
        .select("email, created_at")
        .order("created_at", { ascending: false })
        .limit(20)).data ?? [])
    : [];
  const contacts = supabase
    ? ((await supabase
        .from("contacts")
        .select("name, email, message, created_at")
        .order("created_at", { ascending: false })
        .limit(20)).data ?? [])
    : [];

  return (
    <section className="mx-auto w-full max-w-[1300px] px-6 py-16 lg:px-12 lg:py-24">
      <h1 className="font-serif text-5xl tracking-[0.03em] text-white">Admin</h1>
      <p className="mt-5 text-sm text-white/65">
        상품, 구독자, 문의, SNS 설정을 관리하기 위한 초기 관리자 프로토타입입니다.
      </p>
      <div className="mt-12">
        <AdminDashboard />
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <section className="border border-white/20 p-6">
          <h2 className="font-serif text-2xl">Subscribers</h2>
          <ul className="mt-4 space-y-3 text-xs text-white/70">
            {subscribers.map((item) => (
              <li key={item.email}>{item.email}</li>
            ))}
            {!subscribers.length ? <li>구독자가 없습니다.</li> : null}
          </ul>
        </section>
        <section className="border border-white/20 p-6">
          <h2 className="font-serif text-2xl">Contacts</h2>
          <ul className="mt-4 space-y-4 text-xs text-white/70">
            {contacts.map((item, index) => (
              <li key={`${item.email}-${index}`} className="border-b border-white/15 pb-3">
                <p>{item.name}</p>
                <p>{item.email}</p>
                <p className="mt-1 text-white/60">{item.message}</p>
              </li>
            ))}
            {!contacts.length ? <li>문의가 없습니다.</li> : null}
          </ul>
        </section>
      </div>
    </section>
  );
}
