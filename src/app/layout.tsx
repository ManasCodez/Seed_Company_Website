import type { Metadata } from "next";
import { Rozha_One, Tiro_Devanagari_Hindi, Manrope, Yatra_One } from "next/font/google";
import "./globals.css";

const display = Rozha_One({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
  display: "swap",
});
const hindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  variable: "--font-hindi",
  weight: ["400"],
  display: "swap",
});
const deco = Yatra_One({
  subsets: ["devanagari", "latin"],
  variable: "--font-deco",
  weight: "400",
  display: "swap",
});
const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "DesiTokri — भारत की मिट्टी से | Premium Indian Natural Foods",
  description: "Premium Indian natural food products — Makhana, Flaxseed, Sesame, Pumpkin Seeds, Mustard, Kala Chana, Sattu. From the richness of Indian farms to your everyday table.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${hindi.variable} ${deco.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
