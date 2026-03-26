export type ProductCategory = "magazine" | "editorial";

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  price: number;
  currency: string;
  category: ProductCategory;
  cover_image_url: string | null;
  hero_image_url: string | null;
  is_featured: boolean;
  published_at: string | null;
  created_at?: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  image_url: string;
  sort_order: number;
  kind: "detail" | "viewer";
};

export type SiteSettings = {
  instagram_url: string | null;
  facebook_url: string | null;
};
