import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-nu-amber-r5qsnaw7eh.vercel.app"),
  title: {
    default: "Muhammed Emin Uyar — Fizik Mühendisi & Geliştirici",
    template: "%s | Muhammed Emin Uyar",
  },
  description:
    "Ankara Üniversitesi Fizik Mühendisliği öğrencisi. Yazılım, fizik simülasyonları ve açık kaynak projeler.",
  keywords: ["fizik mühendisliği", "yazılım", "portföy", "ankara üniversitesi", "fizik simülasyonu"],
  authors: [{ name: "Muhammed Emin Uyar" }],
  creator: "Muhammed Emin Uyar",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://muhammeduyar.dev",
    title: "Muhammed Emin Uyar — Fizik Mühendisi & Geliştirici",
    description:
      "Ankara Üniversitesi Fizik Mühendisliği öğrencisi. Yazılım, fizik simülasyonları ve açık kaynak projeler.",
    siteName: "Muhammed Emin Uyar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Emin Uyar",
    description: "Fizik Mühendisi & Geliştirici",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200]
                     focus:px-4 focus:py-2 focus:bg-[#6366f1] focus:text-white focus:rounded-lg
                     focus:text-sm focus:font-medium focus:shadow-lg"
        >
          İçeriğe geç
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
