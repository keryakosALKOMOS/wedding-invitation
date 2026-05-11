import type { Metadata } from "next";
import { Cinzel, Great_Vibes, Cairo, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-great-vibes" });
const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Mina & Marina | Save The Date",
  description: "A New Forever Begins. Join us to celebrate the wedding of Mina & Marina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${greatVibes.variable} ${cairo.variable} ${inter.variable}`}>
      <body className="bg-black text-white font-inter overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
