import type { Metadata } from "next";
import { Shippori_Mincho_B1, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const shippori = Shippori_Mincho_B1({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-serif-ja",
  display: "swap",
});

const libre = Libre_Baskerville({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-serif-en",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MISHIMA MOMOKA",
  description: "MM Portfolio Site",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body
        className={`
          ${shippori.variable}
          ${libre.variable}
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}
