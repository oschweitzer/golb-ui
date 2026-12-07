import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import type { ReactNode } from "react";
import { NavBar } from "@/components/NavBar";
import "./globals.css";
import { Providers } from "./providers";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  title: "Golb - a blog story",
  description: "Next.js application for blogging",
  icons: { icon: "/blog512.png", apple: "/blog512.png" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#2b2d42" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <Providers>
          <NavBar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
