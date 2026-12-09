import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  enquiries,
  familyApplications,
  workerApplications,
} from "@/db/schema";
import { desc, count } from "drizzle-orm";

/**
 * Read-only view of live submissions for the administration portal.
 * Demonstration data shown alongside is clearly labelled in the UI.
 */
export async function GET() {
  try {
    const [familyRows, workerRows, enquiryRows, familyTotal, workerTotal] =
      await Promise.all([
        db
          .select()
          .from(familyApplications)
          .orderBy(desc(familyApplications.createdAt))
          .limit(12),
        db
          .select()
          .from(workerApplications)
          .orderBy(desc(workerApplications.createdAt))
          .limit(12),
        db
          .select()
          .from(enquiries)
          .orderBy(desc(enquiries.createdAt))
          .limit(12),
        db.select({ n: count() }).from(familyApplications),
        db.select({ n: count() }).from(workerApplications),
      ]);

    return NextResponse.json({
      families: familyRows,
      workers: workerRows,
      enquiries: enquiryRows,
      totals: {
        families: Number(familyTotal[0]?.n ?? 0),
        workers: Number(workerTotal[0]?.n ?? 0),
        enquiries: enquiryRows.length,
      },
    });
  } catch (err) {
    console.error("applications read error", err);
    return NextResponse.json(
      { error: "Unable to read submissions." },
      { status: 500 },
    );
  }
}
