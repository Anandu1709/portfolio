import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Anandu Biny | AI Engineer Software Developer Frontend Engineer",
  description: "Building intelligent digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-satoshi: 'Satoshi', sans-serif;
          }
        `}</style>
      </head>
      <body className={`${inter.variable} font-sans bg-background text-foreground antialiased`}>
        <SmoothScroll>
          <div className="fixed inset-0 z-0 pointer-events-none bg-noise"></div>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
