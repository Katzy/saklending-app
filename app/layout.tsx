import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CANONICAL_ORIGIN } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  // Makes relative canonical/OG URLs resolve to the real domain, not the *.vercel.app deployment URL
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: "SAK Lending",
  description: "Expert commercial lending solutions. Competitive rates, personalized service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body className={`${inter.className} bg-gray-50 text-gray-800`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
