import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "2026 Triumph Street Triple RS 765 | Born on the Track",
  description: "The 2026 Triumph Street Triple RS 765. 130 PS, Brembo Stylema brakes, Öhlins suspension, 5\" TFT. The pinnacle of performance naked motorcycle engineering.",
  keywords: ["Triumph", "Street Triple RS", "765", "Naked Motorcycle", "Performance Bike", "Brembo", "Öhlins", "2026"],
  robots: "index, follow",
  openGraph: {
    title: "2026 Triumph Street Triple RS 765 | Born on the Track",
    description: "130 PS, Brembo Stylema, Öhlins, IMU-controlled electronics. The pinnacle of Triumph's Street Triple range.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "2026 Triumph Street Triple RS 765",
    description: "Pure Performance. Untamed. 130 PS of Moto2™-derived power.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable} dark`}>
      <body className="bg-[var(--color-background)] text-[var(--color-foreground)] font-sans antialiased overflow-x-hidden selection:bg-[var(--color-primary)] selection:text-black">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
