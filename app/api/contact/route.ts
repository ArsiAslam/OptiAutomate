import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const res = await fetch(
      "https://script.google.com/macros/s/AKfycbxasb_AeardzG7hdzxTuqH-Xs3ZvQm1cUh8g_09N-r0mi968RMxlNavk0_jY9MZ9pYr/exec",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );

    // 🔥 IMPORTANT: DO NOT TRUST SCRIPT RESPONSE
    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: "Google Script failed" },
        { status: 500 },
      );
    }

    // ✅ FORCE SUCCESS
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 },
    );
  }
}
