import { NextResponse } from "next/server";
import { z } from "zod";
import { rnePending, startRneBatch } from "@/features/compliance/rne";
import { requireAppAccess } from "@/lib/app-access";
import { withDb } from "@/lib/with-db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const denied = requireAppAccess(req);
  if (denied) return denied;
  return withDb(async (db) => {
    const { clear, excluded, pending, pendingEmails, pendingPhones } = await rnePending(db);
    return NextResponse.json({ ok: true, clear, excluded, pending, pendingEmails, pendingPhones });
  });
}

/** F57 · Starts a consultation: the CSV for the CRC bulk check, one per kind (email or phone). */
export async function POST(req: Request) {
  const denied = requireAppAccess(req);
  if (denied) return denied;
  const body = z.object({ kind: z.enum(["email", "phone"]) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ ok: false, error: "kind debe ser email o phone" }, { status: 400 });
  return withDb(async (db) => {
    const { csv, count } = await startRneBatch(db, body.data.kind);
    return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "x-rows": String(count) } });
  });
}
