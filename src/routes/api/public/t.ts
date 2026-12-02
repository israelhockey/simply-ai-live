import { createFileRoute } from "@tanstack/react-router";

const DEMOS: Record<string, string> = {
  israel: "https://israel.simplyailive.com",
  northamerica: "https://northamerica.simplyailive.com",
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const Route = createFileRoute("/api/public/t")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const demo = (url.searchParams.get("d") ?? "").toLowerCase();
        const target = DEMOS[demo];
        if (!target) {
          return new Response(null, { status: 302, headers: { Location: "https://simplyailive.com/real-estate" } });
        }

        const leadParam = url.searchParams.get("l") ?? "";
        const leadId = UUID.test(leadParam) ? leadParam : null;
        const campaign = (url.searchParams.get("c") ?? "").slice(0, 80) || null;

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          await supabaseAdmin.from("demo_clicks").insert({
            lead_id: leadId,
            demo,
            campaign,
            user_agent: (request.headers.get("user-agent") ?? "").slice(0, 400) || null,
            referer: (request.headers.get("referer") ?? "").slice(0, 400) || null,
          });
        } catch (error) {
          console.error("[demo-click] log failed", error);
        }

        return new Response(null, {
          status: 302,
          headers: { Location: target, "Cache-Control": "no-store" },
        });
      },
    },
  },
});
