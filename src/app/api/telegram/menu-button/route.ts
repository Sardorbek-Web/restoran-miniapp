import { NextResponse } from "next/server";
import { setTelegramMenuButton } from "@/lib/telegram/set-menu-button";

export async function GET() {
  try {
    const data = await setTelegramMenuButton();
    return NextResponse.json({ ok: true, data });
  } catch (error: any) {
    return NextResponse.json(
      {
        ok: false,
        error: error?.message || "Menu button o‘rnatishda xato",
      },
      { status: 500 },
    );
  }
}