import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceSupabase } from "@/lib/supabase";

const schema = z.object({
  email: z.string().email(),
  agreed: z.literal(true),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const supabase = createServiceSupabase();

    const { error } = await supabase
      .from("subscribers")
      .insert({ email: body.email, agreed_to_marketing: body.agreed });
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json({ message: "구독이 등록되었습니다." });
  } catch {
    return NextResponse.json({ message: "유효하지 않은 요청입니다." }, { status: 400 });
  }
}
