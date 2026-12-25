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

    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
    const slackWebhook = Deno.env.get("SLACK_WEBHOOK_URL");
    const whatsappToken = Deno.env.get("WHATSAPP_TOKEN");
    const whatsappPhoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
    const whatsappTo = Deno.env.get("WHATSAPP_TO");
    const deliveries: Array<Promise<{ channel: string; ok: boolean; status?: number }>> = [];

    if (botToken && chatId) {
      deliveries.push((async () => {
        try {
          const response = await fetch(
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
          return { channel: "telegram", ok: response.ok, status: response.status };
        } catch (error) {
          console.error("Telegram alert delivery failed:", error);
          return { channel: "telegram", ok: false };
        }
      })());
    }
    if (slackWebhook) {
      let webhookUrl: URL;
      try {
        webhookUrl = new URL(slackWebhook);
      } catch {
        return jsonResponse({ error: "Slack webhook secret biçimi geçersiz." }, 500);
      }
      if (webhookUrl.protocol !== "https:" || webhookUrl.hostname !== "hooks.slack.com") {
        return jsonResponse({ error: "Slack webhook secret güvenli bir Slack HTTPS adresi olmalı." }, 500);
      }
      deliveries.push((async () => {
        try {
          const response = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
          });
          return { channel: "slack", ok: response.ok, status: response.status };
        } catch (error) {
          console.error("Slack alert delivery failed:", error);
          return { channel: "slack", ok: false };
        }
      })());
    }
    if (whatsappToken && whatsappPhoneNumberId && whatsappTo) {
      if (!/^\d{5,30}$/.test(whatsappPhoneNumberId) || !/^\+?\d{6,20}$/.test(whatsappTo)) {
        return jsonResponse({ error: "WhatsApp Cloud API alıcı veya telefon numarası kimliği geçersiz." }, 500);
      }
      deliveries.push((async () => {
        try {
          const response = await fetch(
            `https://graph.facebook.com/v22.0/${whatsappPhoneNumberId}/messages`,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${whatsappToken}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                messaging_product: "whatsapp",
                to: whatsappTo,
                type: "text",
                text: { body: text },
              }),
            },
          );
          return { channel: "whatsapp", ok: response.ok, status: response.status };
        } catch (error) {
          console.error("WhatsApp alert delivery failed:", error);
          return { channel: "whatsapp", ok: false };
        }
      })());
    }

    const results = await Promise.all(deliveries);
    const failed = results.filter(result => !result.ok);
    if (failed.length) {
      console.error("Alert channel(s) rejected the message:", failed);
      return jsonResponse({
        configured: results.length > 0,
        sent: results.some(result => result.ok),
        channels: results,
        error: "Bir veya daha fazla bildirim kanalı mesajı kabul etmedi.",
      }, 502);
    }
    return jsonResponse({
      configured: results.length > 0,
      sent: results.length > 0,
      channels: results,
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
