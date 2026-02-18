import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "T. Oki Trading | High-End Home Improvement Showroom",
  description: "Hawaii's premier home improvement showroom serving the islands since 1981. TOTO, Jacuzzi, Hansgrohe, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-warm-white text-charcoal font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
