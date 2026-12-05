import type { Metadata } from "next";
import { Almendra, Lexend_Deca } from "next/font/google";
import "./globals.css";

// ponytail: Almendra stands in for Bradley Gratis; swap to next/font/local when .ttf/.woff2 is added.
const almendra = Almendra({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Amerta Kingdom — Fachrian’s Portfolio",
  description:
    "Portfolio of Amerta (Fachrian), Interactive Design and Technology student at BINUS University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${almendra.variable} ${lexendDeca.variable} scroll-smooth`}
    >
      <body className="bg-[#120d06] text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
