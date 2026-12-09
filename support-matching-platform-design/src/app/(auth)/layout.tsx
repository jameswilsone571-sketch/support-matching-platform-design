import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f6fafd]">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
          <Link href="/" aria-label="Lean On Us home">
            <Logo />
          </Link>
          <Link
            href="/"
            className="text-[14px] font-semibold text-quiet transition hover:text-brand"
          >
            ← Back to website
          </Link>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-[1240px] px-5 py-10 lg:px-8 lg:py-14">
        {children}
      </main>
    </div>
  );
}
