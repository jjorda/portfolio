import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const siteUrl = "https://jjorda.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Juan Jordá Montejano | Senior Developer",
  description:
    "Portfolio de Juan Jordá Montejano, Senior Developer especializado en Java, Spring Boot, microservicios y desarrollo end-to-end.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "Juan Jordá Montejano",
    title: "Juan Jordá Montejano | Senior Developer",
    description:
      "Desarrollo backend, arquitecturas escalables y experiencias digitales end-to-end.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${jetBrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
