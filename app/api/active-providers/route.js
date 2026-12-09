// Son 30 günde etkin vitrin sahiplerinin kimlikleri (sıralama için; mantık lib/activeProviders.js).
// CDN'de 1 saat önbelleklenir; hata olursa boş liste döner ve sıralama eskisi gibi kalır.
import { createClient } from "@supabase/supabase-js";
import { getActiveProviderIds } from "../../../lib/activeProviders";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return Response.json({ ids: [] });
  try {
    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    const ids = await getActiveProviderIds(admin);
    return Response.json({ ids }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
  } catch (err) {
    console.error("active-providers", err?.message);
    return Response.json({ ids: [] }, { headers: { "Cache-Control": "public, s-maxage=300" } });
  }
}
