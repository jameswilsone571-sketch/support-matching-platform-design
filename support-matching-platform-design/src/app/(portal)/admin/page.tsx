import type { Metadata } from "next";
import { AdminPortal } from "@/components/portal/AdminPortal";

export const metadata: Metadata = {
  title: "Administration Portal",
  description: "Lean On Us administration — families, support workers, matching management, payments and reports.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
