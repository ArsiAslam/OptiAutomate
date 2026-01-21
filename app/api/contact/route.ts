import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const res = await fetch(
      "https://script.google.com/macros/s/AKfycbwV2cMoPGvCYKQFXRg0Cmkvqnq6cKkXeCzYVHKKMTmCk1vxBYW70EfA4S0RuotjCiM/exec", // Replace with your Apps Script Web App URL
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );

    const data = await res.json();

    if (data.result === "success") {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: false, error: data.error });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message });
  }
}
