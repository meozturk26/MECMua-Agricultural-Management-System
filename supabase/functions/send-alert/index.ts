const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type AlertPayload = {
  fieldName?: string;
  alertType?: string;
  severity?: string;
  message?: string;
  value?: number | string | null;
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

async function authenticateUser(request: Request): Promise<boolean> {
  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return false;

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase authentication configuration is missing.");
  }

  const response = await fetch(
    `${supabaseUrl.replace(/\/+$/, "")}/auth/v1/user`,
    {
      headers: {
        Authorization: authorization,
        apikey: supabaseAnonKey,
      },
    },
  );
  return response.ok;
}

Deno.serve(async (request: Request): Promise<Response> => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { status: 200, headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return jsonResponse({ error: "Yalnızca POST istekleri kabul edilir." }, 405);
  }

  try {
    if (!await authenticateUser(request)) {
      return jsonResponse({
        error: "Bildirim göndermek için geçerli bir kullanıcı oturumu gerekir.",
      }, 401);
    }

    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
    if (!botToken || !chatId) {
      return jsonResponse({
        configured: false,
        sent: false,
        message: "TELEGRAM_BOT_TOKEN veya TELEGRAM_CHAT_ID secret henüz tanımlanmamış.",
      }, 200);
    }

    let body: AlertPayload;
    try {
      body = (await request.json()) as AlertPayload;
    } catch {
      return jsonResponse({ error: "İstek gövdesi geçerli JSON değil." }, 400);
    }

    const message = typeof body.message === "string" ? body.message.trim().slice(0, 1500) : "";
    if (!message) {
      return jsonResponse({ error: "Bildirim mesajı boş olamaz." }, 400);
    }

    const fieldName = typeof body.fieldName === "string" && body.fieldName.trim()
      ? body.fieldName.trim().slice(0, 120)
      : "MECMua Parseli";
    const alertType = typeof body.alertType === "string" ? body.alertType.slice(0, 40) : "saha";
    const severity = body.severity === "critical" ? "KRİTİK" : "UYARI";

    const text = [
      `🚨 MECMua ${severity} (${alertType.toUpperCase()})`,
      `Parsel: ${fieldName}`,
      message,
    ].join("\n");

    const tgRes = await fetch(
      `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
      },
    );

    if (!tgRes.ok) {
      console.error("Telegram API error:", tgRes.status);
      return jsonResponse({
        configured: true,
        sent: false,
        error: `Telegram bildirimi gönderilemedi (${tgRes.status}).`,
      }, 502);
    }

    return jsonResponse({
      configured: true,
      sent: true,
    }, 200);
  } catch (error) {
    console.error("send-alert error:", error);
    return jsonResponse({
      configured: true,
      sent: false,
      error: "Bildirim servisinde beklenmeyen bir hata oluştu.",
    }, 500);
  }
});
