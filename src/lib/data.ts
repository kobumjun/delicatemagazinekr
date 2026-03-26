import { createPublicSupabase } from "@/lib/supabase";
import type { Product, ProductImage, SiteSettings } from "@/types";

const fallbackProducts: Product[] = [
  {
    id: "p1",
    slug: "volume-01-midnight-notes",
    title: "VOLUME 01",
    subtitle: "Midnight Notes",
    description: "흑백의 결을 따라 기록된 도시의 밤과 인물.",
    price: 29000,
    currency: "KRW",
    category: "magazine",
    cover_image_url:
      "https://images.unsplash.com/photo-1515378791036-0648a814c963?auto=format&fit=crop&w=900&q=80",
    hero_image_url:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
    is_featured: true,
    published_at: new Date().toISOString(),
  },
  {
    id: "p2",
    slug: "volume-02-quiet-shape",
    title: "VOLUME 02",
    subtitle: "Quiet Shape",
    description: "정제된 실루엣과 질감에 대한 에디토리얼 셀렉션.",
    price: 32000,
    currency: "KRW",
    category: "magazine",
    cover_image_url:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=900&q=80",
    hero_image_url: null,
    is_featured: true,
    published_at: new Date().toISOString(),
  },
];

const fallbackSettings: SiteSettings = {
  instagram_url: null,
  facebook_url: null,
};

export const getSiteSettings = async (): Promise<SiteSettings> => {
  const supabase = createPublicSupabase();
  if (!supabase) return fallbackSettings;

  const { data } = await supabase
    .from("site_settings")
    .select("instagram_url, facebook_url")
    .limit(1)
    .maybeSingle();
  return data ?? fallbackSettings;
};

export const getProducts = async (
  category?: "magazine" | "editorial",
): Promise<Product[]> => {
  const supabase = createPublicSupabase();
  if (!supabase) {
    return category
      ? fallbackProducts.filter((product) => product.category === category)
      : fallbackProducts;
  }

  let query = supabase
    .from("products")
    .select("*")
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(24);
  if (category) {
    query = query.eq("category", category);
  }
  const { data } = await query;
  if (!data?.length) return fallbackProducts;
  return data as Product[];
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  const products = await getProducts("magazine");
  return products.filter((item) => item.is_featured).slice(0, 6);
};

export const getProductBySlug = async (
  slug: string,
): Promise<{
  product: Product | null;
  detailImages: ProductImage[];
  viewerImages: ProductImage[];
}> => {
  const supabase = createPublicSupabase();
  if (!supabase) {
    const fallback = fallbackProducts.find((item) => item.slug === slug) ?? null;
    return { product: fallback, detailImages: [], viewerImages: [] };
  }

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (!product) {
    return { product: null, detailImages: [], viewerImages: [] };
  }

  const { data: images } = await supabase
    .from("product_images")
    .select("*")
    .eq("product_id", product.id)
    .order("sort_order", { ascending: true });

  const detailImages = (images ?? []).filter((item) => item.kind === "detail");
  const viewerImages = (images ?? []).filter((item) => item.kind === "viewer");

  return {
    product: product as Product,
    detailImages: detailImages as ProductImage[],
    viewerImages: viewerImages as ProductImage[],
  };
};
