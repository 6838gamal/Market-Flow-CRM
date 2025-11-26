import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import AppHeader from "@/components/layout/header";
import AppSidebar from "@/components/layout/sidebar";
import { Providers } from "@/components/providers";
import { SidebarInset } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "MarketFlow CRM",
  description: "نظام إدارة علاقات العملاء لوكالات التسويق",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("font-body antialiased", inter.variable, spaceGrotesk.variable)}>
        <Providers>
          <AppSidebar />
          <SidebarInset>
            <AppHeader />
            <main className="p-4 lg:p-6">{children}</main>
          </SidebarInset>
        </Providers>
      </body>
    </html>
  );
}
