import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import {
  getAdminAccess,
  getAdminOverview,
  getEmailLog,
  listBusinessInquiries,
  listContacts,
  listEmailLogs,
  listMessages,
  listOutreachLeads,
  listDemoClicks,
  listRegistrations,
  listStarterKitLeads,
  listWebDesignOrders,
  listWalkthroughInquiries,
  previewLeadEmail,
  sendLeadBatch,
  sendLeadEmail,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard | Simply AI Live" },
      { name: "description", content: "Private dashboard for Simply AI Live bookings, enquiries and emails." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function when(value: string | null | undefined) {
  if (!value) return "—";
  const d = new Date(value);
  return `${d.toLocaleDateString("en-GB")} ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="whitespace-nowrap px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      {children}
    </th>
  );
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-3 py-2 align-top text-sm">{children}</td>;
}

function DataTable({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  if (rows.length === 0) {
    return <p className="px-3 py-8 text-sm text-muted-foreground">Nothing here yet.</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="border-b bg-muted/40">
          <tr>
            {headers.map((h) => (
              <Th key={h}>{h}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} className="border-b last:border-0 hover:bg-muted/30">
              {cells.map((cell, j) => (
                <Td key={j}>{cell}</Td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function withLinkTarget(html?: string | null) {
  if (!html) return "<p style='font-family:sans-serif;padding:16px'>Loading…</p>";
  return `<base target="_blank">${html}`;
}


function AdminPage() {
  const navigate = useNavigate();
  const access = useServerFn(getAdminAccess);
  const overviewFn = useServerFn(getAdminOverview);
  const registrationsFn = useServerFn(listRegistrations);
  const contactsFn = useServerFn(listContacts);
  const messagesFn = useServerFn(listMessages);
  const inquiriesFn = useServerFn(listBusinessInquiries);
  const ordersFn = useServerFn(listWebDesignOrders);
  const walkthroughFn = useServerFn(listWalkthroughInquiries);
  const starterKitFn = useServerFn(listStarterKitLeads);
  const emailsFn = useServerFn(listEmailLogs);
  const emailFn = useServerFn(getEmailLog);

  const leadsFn = useServerFn(listOutreachLeads);
  const demoClicksFn = useServerFn(listDemoClicks);
  const previewLeadFn = useServerFn(previewLeadEmail);
  const sendLeadFn = useServerFn(sendLeadEmail);
  const sendBatchFn = useServerFn(sendLeadBatch);

  const [openEmailId, setOpenEmailId] = useState<string | null>(null);
  const [emailSearch, setEmailSearch] = useState("");
  const [leadSearch, setLeadSearch] = useState("");
  const [leadAngle, setLeadAngle] = useState("all");
  const [leadTemplate, setLeadTemplate] = useState<"website" | "realestate">("website");
  const [leadGroup, setLeadGroup] = useState<"website" | "realestate">("website");
  const [previewLeadId, setPreviewLeadId] = useState<string | null>(null);
  const [busyLeadId, setBusyLeadId] = useState<string | null>(null);
  const [batchBusy, setBatchBusy] = useState(false);
  const [batchNote, setBatchNote] = useState("");

  const accessQuery = useQuery({ queryKey: ["admin-access"], queryFn: () => access({ data: undefined }) });
  const isAdmin = accessQuery.data?.isAdmin === true;

  const overview = useQuery({
    queryKey: ["admin-overview"],
    queryFn: () => overviewFn({ data: undefined }),
    enabled: isAdmin,
  });
  const registrations = useQuery({
    queryKey: ["admin-registrations"],
    queryFn: () => registrationsFn({ data: undefined }),
    enabled: isAdmin,
  });
  const contacts = useQuery({
    queryKey: ["admin-contacts"],
    queryFn: () => contactsFn({ data: undefined }),
    enabled: isAdmin,
  });
  const starterKit = useQuery({
    queryKey: ["admin-starter-kit"],
    queryFn: () => starterKitFn({ data: undefined }),
    enabled: isAdmin,
  });
  const messages = useQuery({
    queryKey: ["admin-messages"],
    queryFn: () => messagesFn({ data: undefined }),
    enabled: isAdmin,
  });
  const inquiries = useQuery({
    queryKey: ["admin-inquiries"],
    queryFn: () => inquiriesFn({ data: undefined }),
    enabled: isAdmin,
  });
  const orders = useQuery({
    queryKey: ["admin-orders"],
    queryFn: () => ordersFn({ data: undefined }),
    enabled: isAdmin,
  });
  const walkthroughs = useQuery({
    queryKey: ["admin-walkthroughs"],
    queryFn: () => walkthroughFn({ data: undefined }),
    enabled: isAdmin,
  });
  const emails = useQuery({
    queryKey: ["admin-emails"],
    queryFn: () => emailsFn({ data: undefined }),
    enabled: isAdmin,
  });
  const leads = useQuery({
    queryKey: ["admin-leads"],
    queryFn: () => leadsFn({ data: undefined }),
    enabled: isAdmin,
    retry: false,
  });
  const demoClicks = useQuery({
    queryKey: ["admin-demo-clicks"],
    queryFn: () => demoClicksFn({ data: undefined }),
    enabled: isAdmin,
    retry: false,
  });
  const emailDetail = useQuery({
    queryKey: ["admin-email", openEmailId],
    queryFn: () => emailFn({ data: { id: openEmailId as string } }),
    enabled: isAdmin && Boolean(openEmailId),
    retry: false,
  });
  const leadPreview = useQuery({
    queryKey: ["admin-lead-preview", previewLeadId, leadTemplate],
    queryFn: () => previewLeadFn({ data: { id: previewLeadId as string, template: leadTemplate } }),
    enabled: isAdmin && Boolean(previewLeadId),
    retry: false,
  });

  const sessionExpired = [
    accessQuery.error,
    overview.error,
    registrations.error,
    contacts.error,
    starterKit.error,
    messages.error,
    inquiries.error,
    orders.error,
    walkthroughs.error,
    emails.error,
    leads.error,
    demoClicks.error,
    emailDetail.error,
    leadPreview.error,
  ].some((err) => err instanceof Error && /unauthor/i.test(err.message));


  useEffect(() => {
    if (!sessionExpired) return;
    void supabase.auth.signOut().then(() => navigate({ to: "/auth", replace: true }));
  }, [sessionExpired, navigate]);


  if (accessQuery.isLoading) {
    return <main className="mx-auto max-w-5xl px-5 py-20 text-sm text-muted-foreground">Loading…</main>;
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-lg px-5 py-24 text-center">
        <h1 className="text-2xl font-bold">No access</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This account is not allowed in the dashboard. Sign in with the owner account.
        </p>
        <Button
          className="mt-6"
          variant="outline"
          onClick={async () => {
            await supabase.auth.signOut();
            navigate({ to: "/auth" });
          }}
        >
          Sign out
        </Button>
      </main>
    );
  }

  const stats = overview.data;
  const emailRows = (emails.data ?? []).filter((row) => {
    if (!emailSearch.trim()) return true;
    const q = emailSearch.toLowerCase();
    return (
      (row.recipient ?? "").toLowerCase().includes(q) ||
      (row.subject ?? "").toLowerCase().includes(q) ||
      (row.template_key ?? "").toLowerCase().includes(q)
    );
  });

  const clickRows = demoClicks.data ?? [];
  const clicksByLead = new Map<string, { total: number; israel: number; northamerica: number; last: string }>();
  for (const c of clickRows) {
    if (!c.lead_id) continue;
    const entry = clicksByLead.get(c.lead_id) ?? { total: 0, israel: 0, northamerica: 0, last: c.created_at };
    entry.total += 1;
    if (c.demo === "israel") entry.israel += 1;
    if (c.demo === "northamerica") entry.northamerica += 1;
    if (c.created_at > entry.last) entry.last = c.created_at;
    clicksByLead.set(c.lead_id, entry);
  }

  const everyLead = leads.data ?? [];
  const websiteLeadCount = everyLead.filter((l) => (l.lead_group ?? "website") !== "realestate").length;
  const agentLeadCount = everyLead.filter((l) => (l.lead_group ?? "website") === "realestate").length;
  const allLeads = everyLead.filter((l) =>
    leadGroup === "realestate"
      ? (l.lead_group ?? "website") === "realestate"
      : (l.lead_group ?? "website") !== "realestate",
  );
  const angles = Array.from(new Set(allLeads.map((l) => l.email_angle ?? "").filter(Boolean))).sort();
  const leadRows = allLeads.filter((l) => {
    if (leadAngle !== "all" && (l.email_angle ?? "") !== leadAngle) return false;
    if (!leadSearch.trim()) return true;
    const q = leadSearch.toLowerCase();
    return [l.business, l.contact_name, l.category, l.market, l.email, l.phone, l.email_angle]
      .some((v) => (v ?? "").toLowerCase().includes(q));
  });

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Everyone who signed up, got in touch, or received an email from us.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={async () => {
            await supabase.auth.signOut();
            navigate({ to: "/auth" });
          }}
        >
          Sign out
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
        {[
          ["Class sign-ups", stats?.registrations],
          ["Contacts", stats?.contacts],
          ["Messages", stats?.messages],
          ["Business enquiries", stats?.inquiries],
          ["Website requests", stats?.webOrders],
          ["Walkthroughs", stats?.walkthroughs],
          ["Emails sent", stats?.emails],
        ].map(([label, value]) => (
          <Card key={String(label)} className="p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value ?? "—"}</p>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="registrations" className="mt-10">
        <TabsList className="flex h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="registrations">Class sign-ups</TabsTrigger>
          <TabsTrigger value="website">24 hour website</TabsTrigger>
          <TabsTrigger value="walkthroughs">Listing walkthroughs</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="business">Business enquiries</TabsTrigger>
          <TabsTrigger value="starterkit">Starter kit signups</TabsTrigger>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
          <TabsTrigger value="leads">Leads ({allLeads.length})</TabsTrigger>
          <TabsTrigger value="emails">Emails</TabsTrigger>
        </TabsList>

        <TabsContent value="registrations">
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Booked", "Name", "Email", "Phone", "Class", "Class date", "Status", "Payment", "Ref"]}
              rows={(registrations.data ?? []).map((r) => [
                when(r.created_at),
                `${r.first_name} ${r.last_name ?? ""}`.trim(),
                r.email,
                r.phone ?? "—",
                r.class_title ?? "—",
                when(r.starts_at),
                <Badge variant="secondary">{r.status}</Badge>,
                <Badge variant={r.payment_status === "paid" ? "default" : "outline"}>{r.payment_status}</Badge>,
                r.reference,
              ])}
            />
          </Card>
        </TabsContent>

        <TabsContent value="website">
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Received", "Name", "Email", "Phone", "Business", "Application details", "Status", "Ref"]}
              rows={(orders.data ?? []).map((o) => [
                when(o.created_at),
                o.full_name,
                o.email,
                o.phone ?? "—",
                o.business_name,
                <span className="block max-w-sm whitespace-pre-wrap">{o.notes ?? "—"}</span>,
                <Badge variant="secondary">{o.status}</Badge>,
                o.reference,
              ])}
            />
          </Card>
        </TabsContent>

        <TabsContent value="walkthroughs">
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Received", "Name", "Email", "Phone", "Agency", "Listing area", "Notes", "Ref"]}
              rows={(walkthroughs.data ?? []).map((w) => [
                when(w.created_at),
                w.full_name,
                <a href={`mailto:${w.email}`} className="underline-offset-2 hover:underline">
                  {w.email}
                </a>,
                w.phone ?? "—",
                w.brokerage ?? "—",
                w.listing_location ?? "—",
                <span className="block max-w-sm whitespace-pre-wrap">{w.notes ?? "—"}</span>,
                w.reference,
              ])}
            />
          </Card>
        </TabsContent>

        <TabsContent value="messages">
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Received", "Name", "Email", "Phone", "Reason", "Message"]}
              rows={(messages.data ?? []).map((m) => [
                when(m.created_at),
                m.name,
                m.email,
                m.phone ?? "—",
                m.reason ?? "—",
                <span className="block max-w-md whitespace-pre-wrap">{m.message}</span>,
              ])}
            />
          </Card>
        </TabsContent>

        <TabsContent value="business">
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Received", "Contact", "Organisation", "Email", "Phone", "People", "Timeframe", "Details"]}
              rows={(inquiries.data ?? []).map((b) => [
                when(b.created_at),
                b.contact_name,
                b.organization,
                b.email,
                b.phone ?? "—",
                b.participants ?? "—",
                b.timeframe ?? "—",
                <span className="block max-w-sm whitespace-pre-wrap">{b.details ?? "—"}</span>,
              ])}
            />
          </Card>
        </TabsContent>

        <TabsContent value="contacts">
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Added", "Name", "Email", "Phone", "Country", "Interest", "From page"]}
              rows={(contacts.data ?? []).map((c) => [
                when(c.created_at),
                `${c.first_name ?? ""} ${c.last_name ?? ""}`.trim() || "—",
                c.email,
                c.phone ?? "—",
                c.country ?? "—",
                c.primary_interest ?? "—",
                c.source_page ?? "—",
              ])}
            />
          </Card>
        </TabsContent>

        <TabsContent value="starterkit">
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Signed up", "Name", "Email", "Phone", "Interested in", "From page", "Campaign", "Marketing"]}
              rows={(starterKit.data ?? []).map((l) => [
                when(l.created_at),
                `${l.first_name ?? ""} ${l.last_name ?? ""}`.trim() || "—",
                l.email,
                l.phone ?? "—",
                l.interest ?? "—",
                l.source_page ?? "—",
                l.campaign ?? "—",
                <Badge variant={l.marketing_ok ? "default" : "outline"}>
                  {l.marketing_ok ? "Yes — ok to email" : "Not opted in"}
                </Badge>,
              ])}
            />
          </Card>
        </TabsContent>

        <TabsContent value="leads">
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border p-3">
            <span className="text-sm font-medium">Lead list:</span>
            <Button
              size="sm"
              variant={leadGroup === "website" ? "default" : "outline"}
              onClick={() => {
                setLeadGroup("website");
                setLeadAngle("all");
                setLeadTemplate("website");
              }}
            >
              Business leads ({websiteLeadCount})
            </Button>
            <Button
              size="sm"
              variant={leadGroup === "realestate" ? "default" : "outline"}
              onClick={() => {
                setLeadGroup("realestate");
                setLeadAngle("all");
                setLeadTemplate("realestate");
              }}
            >
              Real estate agents ({agentLeadCount})
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Input
              className="max-w-sm"
              placeholder="Search business, trade, city or email"
              value={leadSearch}
              onChange={(e) => setLeadSearch(e.target.value)}
            />
            <Button
              size="sm"
              variant={leadAngle === "all" ? "default" : "outline"}
              onClick={() => setLeadAngle("all")}
            >
              All ({allLeads.length})
            </Button>
            {angles.map((a) => (
              <Button
                key={a}
                size="sm"
                variant={leadAngle === a ? "default" : "outline"}
                onClick={() => setLeadAngle(a)}
                title={a}
              >
                {a.split(":")[0]} ({allLeads.filter((l) => l.email_angle === a).length})
              </Button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium">Email to send:</span>
            <Button
              size="sm"
              variant={leadTemplate === "website" ? "default" : "outline"}
              onClick={() => setLeadTemplate("website")}
            >
              Website offer
            </Button>
            <Button
              size="sm"
              variant={leadTemplate === "realestate" ? "default" : "outline"}
              onClick={() => setLeadTemplate("realestate")}
            >
              3D home tours (agents)
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={leadRows.length === 0}
              onClick={() => setPreviewLeadId(leadRows[0]?.id ?? null)}
            >
              Preview this email
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p className="text-sm text-muted-foreground">
              Showing {leadRows.length} of {allLeads.length} leads. The “Email to send” column says which offer each
              business should get.
            </p>
            <Button
              size="sm"
              disabled={batchBusy}
              onClick={async () => {
                setBatchBusy(true);
                setBatchNote("Sending…");
                try {
                  const res = await sendBatchFn({
                    data: { limit: 10, angle: leadAngle, group: leadGroup, template: leadTemplate },
                  });
                  setBatchNote(`Sent ${res.sent}${res.failed ? `, ${res.failed} failed` : ""}.`);
                  await leads.refetch();
                  await emails.refetch();
                } catch {
                  setBatchNote("Something went wrong sending that batch.");
                } finally {
                  setBatchBusy(false);
                }
              }}
            >
              {batchBusy ? "Sending…" : "Send next 10 emails"}
            </Button>
            {batchNote ? <span className="text-sm text-muted-foreground">{batchNote}</span> : null}
          </div>
          <Card className="mt-3 overflow-hidden">
            <DataTable
              headers={[
                "Business",
                "Name",
                "Trade",
                "Area",
                "Email",
                "Phone",
                "Score",
                "Wave",
                "Email to send",
                "Demo clicks",
                "Why (what we noticed)",
                "Personal line to use",
                "Status",
                "",
              ]}
              rows={leadRows.map((l) => [
                l.website ? (
                  <a
                    href={l.website}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    {l.business}
                  </a>
                ) : (
                  <span className="font-semibold">{l.business}</span>
                ),
                l.contact_name ?? "—",
                l.category ?? "—",
                l.market ?? "—",
                l.email ? (
                  <a href={`mailto:${l.email}`} className="underline-offset-2 hover:underline">
                    {l.email}
                  </a>
                ) : (
                  <span className="text-muted-foreground">No email</span>
                ),
                l.phone ?? "—",
                <Badge variant={(l.total_score ?? 0) >= 14 ? "default" : "secondary"}>{l.total_score ?? "—"}</Badge>,
                l.wave ?? "—",
                <Badge variant="outline" className="whitespace-normal text-left">
                  {l.email_angle ?? "—"}
                </Badge>,
                (() => {
                  const c = clicksByLead.get(l.id);
                  if (!c) return <span className="text-muted-foreground">—</span>;
                  return (
                    <div className="whitespace-nowrap">
                      <Badge>{c.total} click{c.total === 1 ? "" : "s"}</Badge>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Israel {c.israel} · Dallas {c.northamerica}
                        <br />
                        {new Date(c.last).toLocaleString()}
                      </div>
                    </div>
                  );
                })(),
                <span className="block max-w-xs whitespace-pre-wrap text-muted-foreground">{l.observation ?? "—"}</span>,
                <span className="block max-w-xs whitespace-pre-wrap">{l.outreach_hook ?? "—"}</span>,
                <Badge variant={l.status === "emailed" ? "default" : "secondary"}>{l.status}</Badge>,
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setPreviewLeadId(l.id)}>
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    disabled={!l.email || busyLeadId === l.id}
                    onClick={async () => {
                      setBusyLeadId(l.id);
                      try {
                        await sendLeadFn({ data: { id: l.id, template: leadTemplate } });
                        await leads.refetch();
                        await emails.refetch();
                      } finally {
                        setBusyLeadId(null);
                      }
                    }}
                  >
                    {busyLeadId === l.id ? "Sending…" : l.status === "emailed" ? "Send again" : "Send"}
                  </Button>
                </div>,
              ])}
            />
          </Card>
        </TabsContent>




        <TabsContent value="emails">
          <div className="mt-4 max-w-sm">
            <Input
              placeholder="Search by email, subject or type"
              value={emailSearch}
              onChange={(e) => setEmailSearch(e.target.value)}
            />
          </div>
          <Card className="mt-4 overflow-hidden">
            <DataTable
              headers={["Sent", "To", "Subject", "Type", "Status", "Linked to", ""]}
              rows={emailRows.map((e) => [
                when(e.created_at),
                e.recipient ?? "—",
                e.subject ?? "—",
                e.template_key ?? "—",
                <Badge variant={e.status === "sent" ? "default" : "destructive"}>{e.status}</Badge>,
                e.related_reference ?? "—",
                <Button size="sm" variant="outline" onClick={() => setOpenEmailId(e.id)}>
                  View email
                </Button>,
              ])}
            />
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={Boolean(openEmailId)} onOpenChange={(open) => !open && setOpenEmailId(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{emailDetail.data?.subject ?? "Email"}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            To {emailDetail.data?.recipient ?? "—"} · {when(emailDetail.data?.created_at)} ·{" "}
            {emailDetail.data?.template_key ?? "—"}
          </p>
          <iframe
            title="Email preview"
            className="h-[60vh] w-full rounded-md border bg-white"
            sandbox="allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
            srcDoc={withLinkTarget(emailDetail.data?.body_html)}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(previewLeadId)} onOpenChange={(open) => !open && setPreviewLeadId(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{leadPreview.data?.subject ?? "Email preview"}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            To {leadPreview.data?.to ?? "—"} · not sent yet
          </p>
          <iframe
            title="Lead email preview"
            className="h-[60vh] w-full rounded-md border bg-white"
            sandbox="allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
            srcDoc={withLinkTarget(leadPreview.data?.html)}
          />

        </DialogContent>
      </Dialog>
    </main>
  );
}
