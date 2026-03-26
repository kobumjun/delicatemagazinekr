import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceSupabase } from "@/lib/supabase";

const schema = z.object({
  instagram_url: z.string().url().nullable().or(z.literal("")),
  facebook_url: z.string().url().nullable().or(z.literal("")),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const supabase = createServiceSupabase();
    const payload = {
      id: 1,
      instagram_url: body.instagram_url || null,
      facebook_url: body.facebook_url || null,
    };

    const { error } = await supabase.from("site_settings").upsert(payload);
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json({ message: "설정이 저장되었습니다." });
  } catch {
    return NextResponse.json({ message: "유효하지 않은 요청입니다." }, { status: 400 });
  }
}
