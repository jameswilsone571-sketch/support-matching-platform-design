import { NextResponse } from "next/server";
import { db } from "@/db";
import { workerApplications } from "@/db/schema";

function ref() {
  return `LOU-W-${Math.floor(100000 + Math.random() * 899999)}`;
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

    const { password, photo, ...answers } = body ?? {};

    const reference = ref();
    await db.insert(workerApplications).values({
      reference,
      fullName,
      email,
      phone,
      answers,
      verification: "Under Review",
    });

    return NextResponse.json({ ok: true, ref: reference });
  } catch (err) {
    console.error("worker registration error", err);
    return NextResponse.json(
      { error: "Unable to store registration." },
      { status: 500 },
    );
  }
}
