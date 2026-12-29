import { NextResponse } from "next/server";
import { LLMS_CACHE_CONTROL, buildLlmsFullTxt } from "@/lib/llms";

export const revalidate = 300;

export function GET() {
  return new NextResponse(buildLlmsFullTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": LLMS_CACHE_CONTROL,
    },
  });
}
