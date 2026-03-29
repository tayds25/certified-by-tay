import type { Metadata } from "next";
import { Caprasimo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const caprasimo = Caprasimo({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caprasimo",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "Certified by Tay",
  description: "Free resources for Web Designers and Developers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${caprasimo.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
