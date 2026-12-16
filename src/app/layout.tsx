import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";
import React from "react";
import navigation from "@/util/navigation.json";
import { NavLink } from "@/components/navlink";
import { SITE_NAME, SITE_URL } from "@/util/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}>
    <header className="absolute top-0 left-0 w-full py-4 pt-8 z-10 px-4 sm:px-8 lg:px-32">
      <nav className="flex sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
        {navigation.map((item, index) => (
          <NavLink key={item.href} {...item} right={index > 0} />
        ))}
      </nav>
    </header>
    <main className="mt-32">{children}</main>
    <Analytics />
    </body>
    </html>
  );
}
