import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceSupabase } from "@/lib/supabase";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(5),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const supabase = createServiceSupabase();

    const { error } = await supabase.from("contacts").insert(body);
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json({ message: "문의가 전송되었습니다." });
  } catch {
    return NextResponse.json({ message: "유효하지 않은 요청입니다." }, { status: 400 });
  }
}
