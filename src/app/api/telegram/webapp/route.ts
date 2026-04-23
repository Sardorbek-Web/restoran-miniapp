import { NextResponse } from "next/server";
import { sendWebAppButton } from "@/lib/telegram/send-webapp-button";

export async function GET() {
  try {
    const data = await sendWebAppButton();
    return NextResponse.json({ ok: true, data });
  } catch (error: any) {
    return NextResponse.json(
      {
        ok: false,
        error: error?.message || "Web app button yuborishda xato",
      },
      { status: 500 },
    );
  }
}