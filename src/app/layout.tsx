import type { Metadata } from "next";
import "./globals.css";
import { EthicsProvider } from "@/components/EthicsProvider";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Ethics Review & Compliance System — IRB Portal",
  description:
    "Institutional Review Board (IRB) & Research Ethics Committee portal built with Next.js, React, Supabase, and Vercel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f4f7fb] text-slate-900">
        <EthicsProvider>
          <div className="flex min-h-screen flex-col lg:flex-row">
            <Sidebar />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </EthicsProvider>
      </body>
    </html>
  );
}
