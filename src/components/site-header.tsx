import Link from "next/link";
import { getSiteSettings } from "@/lib/data";
import { SocialLinks } from "@/components/social-links";

const navItems = [
  { href: "/magazine", label: "Magazine" },
  { href: "/editorials", label: "Editorials" },
  { href: "/submissions", label: "Submissions" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const settings = await getSiteSettings();

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-24 w-full max-w-[1300px] items-center justify-between px-6 lg:px-12">
        <nav className="hidden gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 text-center font-serif text-[13px] tracking-[0.35em] text-white"
        >
          DELICATE - MAGAZINE -
        </Link>
        <SocialLinks
          instagramUrl={settings.instagram_url}
          facebookUrl={settings.facebook_url}
        />
      </div>
    </header>
  );
}
