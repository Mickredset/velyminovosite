import { NextResponse } from "next/server";
import { createHash } from "node:crypto";

export async function POST(request: Request) {
  const form = await request.formData();

  const fullName = String(form.get("fullName") ?? "").trim().replace(/\s+/g, " ");
  const plotNumber = String(form.get("plotNumber") ?? "").trim();
  const isOwner = form.get("isOwner") === "on";

  if (!fullName || !plotNumber) {
    return NextResponse.json({ error: "Нужны ФИО и номер участка" }, { status: 400 });
  }

  const raw = `${fullName.toLowerCase()}|${plotNumber}|${isOwner ? "own" : "other"}`;
  const hash = createHash("sha256").update(raw).digest("hex").toUpperCase();
  const code = hash.slice(0, 12).match(/.{4}/g)!.join("-");

  return NextResponse.json({ code, fullName, plotNumber, isOwner });
}