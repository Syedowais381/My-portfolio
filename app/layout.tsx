import type { Metadata, Viewport } from "next";
import { Archivo, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  variable: "--f-display",
  axes: ["wdth"],
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--f-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--f-mono",
  display: "swap",
});

const title = "Syed Owais Quadri — Software Engineer";
const description =
  "Software engineer building backend systems, API integrations and automation. Java 21 / Spring Boot, Next.js, PostgreSQL, Docker, n8n.";

export const metadata: Metadata = {
  metadataBase: new URL("https://syed-owais.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/photos/desk-red.jpg", width: 1100, height: 1956 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/photos/desk-red.jpg"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0c",
};

/* Skip the boot screen on repeat visits / reduced motion, before first paint. */
const bootScript = `try{if(sessionStorage.getItem('booted')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('booted','skip-boot')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.boot{display:none!important}.intro,.intro-photo,.hn-ch,.rv{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <Preloader />
        <Cursor />
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
