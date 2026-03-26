import { Hero } from "@/components/hero";
import { ProductRail } from "@/components/product-rail";
import { SubscribeForm } from "@/components/subscribe-form";
import { getFeaturedProducts, getSiteSettings } from "@/lib/data";

export default async function Home() {
  const [settings, products] = await Promise.all([
    getSiteSettings(),
    getFeaturedProducts(),
  ]);

  return (
    <>
      <Hero
        heading="Images of restraint, curated for a modern editorial commerce."
        subheading="도시의 질감과 인물의 결을 따라, 매 호마다 제한 수량의 컬렉션을 선보입니다."
        imageUrl="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1400&q=80"
        settings={settings}
      />
      <SubscribeForm />
      <ProductRail title="Selected Issues" products={products} />
    </>
  );
}
