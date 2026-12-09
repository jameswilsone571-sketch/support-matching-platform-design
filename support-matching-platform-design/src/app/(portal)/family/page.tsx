import type { Metadata } from "next";
import { FamilyPortal } from "@/components/portal/FamilyPortal";

export const metadata: Metadata = {
  title: "Family Dashboard",
  description: "Lean On Us family portal — requirements, suggested matches, messages and bookings.",
};

export default function FamilyPage() {
  return <FamilyPortal />;
}
