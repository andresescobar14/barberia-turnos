import type { Metadata } from "next";
import { Manrope, Space_Grotesk, Instrument_Serif, Syne, Geist_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-editorial",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-brand",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NÓRDEN Barber Studio | Tu estilo. Tu norte.",
  description:
    "Barbería contemporánea de precisión. Cortes con carácter, cuidado de barba, rituales de toalla caliente y asesoría de estilo IA. Solicita tu visita online.",
  applicationName: "NÓRDEN Barber Studio",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${syne.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
