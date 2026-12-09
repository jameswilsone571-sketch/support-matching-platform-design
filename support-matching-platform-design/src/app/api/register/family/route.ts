import { NextResponse } from "next/server";
import { db } from "@/db";
import { familyApplications } from "@/db/schema";

function ref() {
  return `LOU-F-${Math.floor(100000 + Math.random() * 899999)}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const fullName = String(body?.fullName ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email and phone are required." },
        { status: 400 },
      );
    }

    const { password, confirm, agree, ...answers } = body ?? {};

    const reference = ref();
    await db.insert(familyApplications).values({
      reference,
      fullName,
      email,
      phone,
      answers,
      status: "submitted",
    });

    return NextResponse.json({ ok: true, ref: reference });
  } catch (err) {
    console.error("family registration error", err);
    return NextResponse.json(
      { error: "Unable to store registration." },
      { status: 500 },
    );
  }
}
