const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type NdviRequest = {
  fieldId?: string;
  fieldName?: string;
  geojson?: Record<string, unknown>;
  start?: number;
  end?: number;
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

function normalizeGeoJsonFeature(
  raw: Record<string, unknown> | undefined,
  name: string,
): Record<string, unknown> | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  if (raw.type === "Feature" && raw.geometry && typeof raw.geometry === "object") {
    return {
      type: "Feature",
      properties: { name: name.slice(0, 120) },
      geometry: raw.geometry,
    };
  }
  if (raw.type === "Polygon" || raw.type === "MultiPolygon") {
    return {
      type: "Feature",
      properties: { name: name.slice(0, 120) },
      geometry: raw,
    };
  }
  return null;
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
        error: "Uydu NDVI sorgusu için geçerli bir kullanıcı oturumu gerekir.",
      }, 401);
    }

    const agroApiKey = Deno.env.get("AGRO_API_KEY");
    if (!agroApiKey) {
      return jsonResponse({
        configured: false,
        fallback: true,
        source: "model",
        message: "AGRO_API_KEY secret henüz tanımlanmadığı için model NDVI kullanılıyor.",
      }, 200);
    }

    let body: NdviRequest;
    try {
      body = (await request.json()) as NdviRequest;
    } catch {
      return jsonResponse({ error: "İstek gövdesi geçerli JSON değil." }, 400);
    }

    const fieldName = typeof body.fieldName === "string" && body.fieldName.trim()
      ? body.fieldName.trim()
      : "MECMua Parseli";
    const geoJson = normalizeGeoJsonFeature(body.geojson, fieldName);
    if (!geoJson) {
      return jsonResponse({
        error: "Geçerli bir parsel poligonu (GeoJSON Feature/Polygon) gönderilmelidir.",
      }, 400);
    }

    const agroBase = "https://api.agromonitoring.com/agro/1.0";
    const nowSec = Math.floor(Date.now() / 1000);
    const startSec = Number.isFinite(body.start) ? Number(body.start) : nowSec - 30 * 86400;
    const endSec = Number.isFinite(body.end) ? Number(body.end) : nowSec;

    // 1. Register or create polygon on AgroMonitoring
    const polyRes = await fetch(
      `${agroBase}/polygons?appid=${encodeURIComponent(agroApiKey)}&duplicated=true`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fieldName,
          geo_json: geoJson,
        }),
      },
    );

    if (!polyRes.ok) {
      const errText = await polyRes.text().catch(() => "");
      console.error("AgroMonitoring polygon error:", polyRes.status, errText);
      return jsonResponse({
        configured: true,
        fallback: true,
        source: "model",
        error: `AgroMonitoring poligon hatası (${polyRes.status}). Model NDVI kullanılıyor.`,
      }, 200);
    }

    const polygon = await polyRes.json() as { id?: string; area?: number };
    if (!polygon?.id) {
      return jsonResponse({
        configured: true,
        fallback: true,
        source: "model",
        error: "AgroMonitoring geçerli poligon kimliği döndürmedi.",
      }, 200);
    }

    // 2. Fetch latest satellite imagery metadata (for tile URL and capture timestamp)
    const imageryRes = await fetch(
      `${agroBase}/image/search?start=${startSec}&end=${endSec}&polyid=${encodeURIComponent(polygon.id)}&appid=${encodeURIComponent(agroApiKey)}`,
    );
    const imagery = imageryRes.ok
      ? (await imageryRes.json().catch(() => [])) as Array<Record<string, unknown>>
      : [];

    const latestScene = Array.isArray(imagery) && imagery.length > 0
      ? [...imagery].sort((a, b) => Number(b.dt || 0) - Number(a.dt || 0))[0]
      : null;

    // 3. Fetch NDVI historical statistics
    const statsRes = await fetch(
      `${agroBase}/ndvi/history?start=${startSec}&end=${endSec}&polyid=${encodeURIComponent(polygon.id)}&appid=${encodeURIComponent(agroApiKey)}`,
    );
    const stats = statsRes.ok
      ? (await statsRes.json().catch(() => [])) as Array<Record<string, unknown>>
      : [];

    const latestStat = Array.isArray(stats) && stats.length > 0
      ? [...stats].sort((a, b) => Number(b.dt || 0) - Number(a.dt || 0))[0]
      : null;

    const meanNdvi = latestStat && typeof latestStat.data === "object" && latestStat.data !== null
      ? Number((latestStat.data as Record<string, unknown>).mean)
      : NaN;

    if (!Number.isFinite(meanNdvi)) {
      return jsonResponse({
        configured: true,
        fallback: true,
        source: "model",
        polygonId: polygon.id,
        message: "Son 30 gün içinde bulutsuz uydu NDVI verisi bulunamadı. Model NDVI kullanılıyor.",
      }, 200);
    }

    const tileUrl = latestScene && typeof latestScene.tile === "object" && latestScene.tile !== null
      ? (latestScene.tile as Record<string, unknown>).ndvi || null
      : null;

    return jsonResponse({
      configured: true,
      fallback: false,
      source: "agromonitoring",
      polygonId: polygon.id,
      ndvi: Math.max(-1, Math.min(1, meanNdvi)),
      capturedAt: latestStat?.dt ? new Date(Number(latestStat.dt) * 1000).toISOString() : null,
      cloudCoverage: latestScene?.cl ?? null,
      tileUrl,
    }, 200);
  } catch (error) {
    console.error("agromonitoring-ndvi error:", error);
    return jsonResponse({
      configured: true,
      fallback: true,
      source: "model",
      error: "Uydu NDVI servisine ulaşılamadı. Model NDVI kullanılıyor.",
    }, 200);
  }
});
