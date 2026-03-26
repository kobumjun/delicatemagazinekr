import { NextResponse } from "next/server";
import { z } from "zod";
import { createCheckoutSession } from "@/lib/payment";

const schema = z.object({
  productId: z.string().min(1),
  userId: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const session = await createCheckoutSession(body);
    return NextResponse.json(session);
  } catch {
    return NextResponse.json({ message: "유효하지 않은 요청입니다." }, { status: 400 });
  }
}
