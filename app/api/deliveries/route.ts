import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Endpoint demonstrativo de entregas. O fluxo principal usa localStorage para deploy simples na Vercel."
  });
}
