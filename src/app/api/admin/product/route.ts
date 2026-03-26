import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceSupabase } from "@/lib/supabase";

const schema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  price: z.number().nonnegative(),
  category: z.enum(["magazine", "editorial"]).default("magazine"),
  cover_image_url: z.string().url().optional(),
  description: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const supabase = createServiceSupabase();
    const { error } = await supabase.from("products").insert({
      ...body,
      currency: "KRW",
      is_featured: false,
      subtitle: null,
      hero_image_url: null,
    });
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json({ message: "상품이 저장되었습니다." });
  } catch {
    return NextResponse.json({ message: "유효하지 않은 요청입니다." }, { status: 400 });
  }
}
