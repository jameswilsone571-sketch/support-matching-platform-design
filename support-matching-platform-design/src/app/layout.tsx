import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leanonus.example"),
  title: {
    default: "Lean On Us — Support Matching Service | West Sussex",
    template: "%s | Lean On Us",
  },
  description:
    "Local support connections, matched around real people – not just availability. Lean On Us connects families and individuals across Worthing and Littlehampton with self-employed support workers.",
  keywords: [
    "support matching",
    "West Sussex",
    "Worthing",
    "Littlehampton",
    "person-centred matching",
    "self-employed support workers",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0755a8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body className={`${manrope.variable} ${inter.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
