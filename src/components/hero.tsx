import Image from "next/image";
import { SocialLinks } from "@/components/social-links";
import type { SiteSettings } from "@/types";

type Props = {
  heading: string;
  subheading: string;
  imageUrl: string;
  settings: SiteSettings;
};

export function Hero({ heading, subheading, imageUrl, settings }: Props) {
  return (
    <section className="mx-auto grid w-full max-w-[1300px] grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[1fr_1.3fr] lg:px-12 lg:py-24">
      <div className="flex flex-col justify-end border-l border-white/20 pl-6">
        <p className="mb-5 text-[11px] uppercase tracking-[0.26em] text-white/55">
          Seoul Editorial Commerce
        </p>
        <h1 className="max-w-lg font-serif text-4xl leading-[1.15] tracking-[0.03em] text-white md:text-5xl">
          {heading}
        </h1>
        <p className="mt-8 max-w-md text-sm leading-7 text-white/70">{subheading}</p>
        <div className="mt-10">
          <SocialLinks
            instagramUrl={settings.instagram_url}
            facebookUrl={settings.facebook_url}
          />
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={imageUrl}
          alt="Editorial hero"
          fill
          className="object-cover grayscale"
          priority
        />
      </div>
    </section>
  );
}
