import type { Metadata } from "next";
import { WorkerPortal } from "@/components/portal/WorkerPortal";

export const metadata: Metadata = {
  title: "Support Worker Dashboard",
  description: "Lean On Us support worker portal — availability, potential matches, earnings, training and verification.",
};

export default function WorkerPage() {
  return <WorkerPortal />;
}
