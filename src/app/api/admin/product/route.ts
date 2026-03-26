import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceSupabase } from "@/lib/supabase";

const schema = z.object({
  title: z.string().min(1),
  slug: z.string().optional(),
  price: z.number().nonnegative(),
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("images").filter((item): item is File => item instanceof File);
    const payload = schema.parse({
      title: String(formData.get("title") ?? ""),
      slug: String(formData.get("slug") ?? "") || undefined,
      price: Number(formData.get("price")),
    });
    if (!files.length) {
      return NextResponse.json({ message: "이미지를 1장 이상 업로드하세요." }, { status: 400 });
    }

    const generatedSlug =
      payload.slug ??
      payload.title
        .toLowerCase()
        .replace(/[^a-z0-9가-힣\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");

    const supabase = createServiceSupabase();
    const { data: product, error } = await supabase
      .from("products")
      .insert({
        title: payload.title,
        slug: generatedSlug,
        price: payload.price,
        category: "magazine",
        currency: "KRW",
        is_featured: false,
        subtitle: null,
        hero_image_url: null,
      })
      .select("id")
      .single();

    if (error || !product) {
      return NextResponse.json({ message: error?.message ?? "상품 저장 실패" }, { status: 400 });
    }

    const uploadedUrls: string[] = [];
    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const ext = file.name.split(".").pop() ?? "jpg";
      const path = `${product.id}/${Date.now()}-${index}.${ext}`;
      const bytes = await file.arrayBuffer();
      const upload = await supabase.storage
        .from("product-images")
        .upload(path, bytes, { contentType: file.type, upsert: false });
      if (upload.error) {
        return NextResponse.json({ message: upload.error.message }, { status: 400 });
      }
      const { data } = supabase.storage.from("product-images").getPublicUrl(path);
      uploadedUrls.push(data.publicUrl);
    }

    const imageRows = uploadedUrls.map((imageUrl, index) => ({
      product_id: product.id,
      image_url: imageUrl,
      kind: "detail",
      sort_order: index,
    }));
    const imageInsert = await supabase.from("product_images").insert(imageRows);
    if (imageInsert.error) {
      return NextResponse.json({ message: imageInsert.error.message }, { status: 400 });
    }

    const productUpdate = await supabase
      .from("products")
      .update({
        cover_image_url: uploadedUrls[0],
        hero_image_url: uploadedUrls[0],
      })
      .eq("id", product.id);
    if (productUpdate.error) {
      return NextResponse.json({ message: productUpdate.error.message }, { status: 400 });
    }

    return NextResponse.json({ message: "상품과 이미지가 저장되었습니다." });
  } catch {
    return NextResponse.json({ message: "유효하지 않은 요청입니다." }, { status: 400 });
  }
}
