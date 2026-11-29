import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const clientId =
      typeof body.clientId === "string" ? body.clientId.trim() : "";
    const contact =
      typeof body.contact === "string" ? body.contact.trim() : "";
    const agreed = Boolean(body.agreed);

    if (!clientId || !contact || !agreed) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 },
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error("Telegram env vars are not configured.");
      return NextResponse.json(
        { error: "Form delivery is not configured." },
        { status: 500 },
      );
    }

    const text = [
      "New Weltrade Client ID submission",
      "",
      `Client ID: ${clientId}`,
      `Telegram / WhatsApp: ${contact}`,
      "Agreed to partner code 73649 + risk notice: Yes",
    ].join("\n");

    const telegramRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      },
    );

    const telegramData = (await telegramRes.json()) as {
      ok?: boolean;
      description?: string;
    };

    if (!telegramRes.ok || !telegramData.ok) {
      console.error("Telegram sendMessage failed:", telegramData);
      return NextResponse.json(
        { error: "Could not deliver submission." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("submit-client-id error:", error);
    return NextResponse.json(
      { error: "Unexpected server error." },
      { status: 500 },
    );
  }
}
