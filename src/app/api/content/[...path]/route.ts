import { NextRequest } from "next/server";
import { API_URL } from "@/lib/api";

export const maxDuration = 60;

const ALLOWED_PATH = /^(food\/(guide|konbini|dietary|etiquette)|events\/festivals|tips\/savings|transport\/(jrpass|connections|airports|car-rental|tips)|emergency\/(contacts|phrases|hospitals|tips)|budget\/(cities|estimate)|culture\/(phrases|allergies)|restaurants\/(types|guide(\/[a-z-]{1,30})?)|places\/cities|blog\/posts)$/;
const ALLOWED_PARAMS = ["category", "city", "days", "season", "style"];
const DAY = 86400;

function unavailable(status: number) {
  return Response.json({ error: "Contenido no disponible" }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const path = (await params).path.join("/");
  if (!ALLOWED_PATH.test(path)) return unavailable(404);

  const query = new URLSearchParams();
  for (const name of ALLOWED_PARAMS) {
    const value = request.nextUrl.searchParams.get(name);
    if (value && value.length <= 30) query.set(name, value);
  }

  const maxAge = path === "blog/posts" || path.startsWith("emergency/") ? 3600 : DAY;
  const search = query.size > 0 ? `?${query}` : "";
  try {
    const res = await fetch(`${API_URL}/v1/${path}${search}`, { headers: { Accept: "application/json" }, next: { revalidate: maxAge } });
    if (!res.ok) return unavailable(res.status);
    return Response.json(await res.json(), {
      headers: { "Cache-Control": `public, s-maxage=${maxAge}, stale-while-revalidate=${30 * DAY}` },
    });
  } catch {
    return unavailable(502);
  }
}
