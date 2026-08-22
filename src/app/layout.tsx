import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300","400","500","600","700"],
  display: "swap",
});
const playfair = Playfair_Display({
  subsets:["latin"],
  variable:"--font-playfair",
  display:"swap"
});
const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display:"swap"
});

export const metadata: Metadata = {
  title: "DesiTokri — Rooted in Tradition. Grown for Today.",
  description: "Premium Indian natural food products — Makhana, Flaxseed, Sesame, Pumpkin Seeds, Mustard, Kala Chana, Sattu. From Indian farms to your table.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${playfair.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
