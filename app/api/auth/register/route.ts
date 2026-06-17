import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message: "Endpoint demonstrativo de cadastro serverless."
  });
}
