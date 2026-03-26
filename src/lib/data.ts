import { createServerReadSupabase } from "@/lib/supabase";
import type { Product, ProductImage, SiteSettings } from "@/types";

const fallbackSettings: SiteSettings = {
  instagram_url: null,
  facebook_url: null,
};

export const getSiteSettings = async (): Promise<SiteSettings> => {
  const supabase = createServerReadSupabase();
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
  const supabase = createServerReadSupabase();
  if (!supabase) return [];

  let query = supabase
    .from("products")
    .select("*")
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(24);
  if (category) {
    query = query.eq("category", category);
  }
  const { data } = await query;
  if (!data?.length) return [];
  return data as Product[];
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  const products = await getProducts("magazine");
  const featured = products.filter((item) => item.is_featured).slice(0, 6);
  return featured.length ? featured : products.slice(0, 6);
};

export const getProductByIdentifier = async (
  identifier: string,
): Promise<{
  product: Product | null;
  detailImages: ProductImage[];
  viewerImages: ProductImage[];
}> => {
  const supabase = createServerReadSupabase();
  if (!supabase) return { product: null, detailImages: [], viewerImages: [] };

  let { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", identifier)
    .maybeSingle();
  if (!product) {
    const byId = await supabase
      .from("products")
      .select("*")
      .eq("id", identifier)
      .maybeSingle();
    product = byId.data ?? null;
  }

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
