import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { InteractiveBackground } from "@/components/InteractiveBackground";
import { AstrometryScrollbar } from "@/components/AstrometryScrollbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gourish Julka — Backend & Systems Developer",
  description:
    "Backend & systems developer. Distributed & local-first applications, agentic tool loops, and zero-cloud platforms.",
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased grain`}
    >
      <body className="min-h-screen flex flex-col relative bg-[#050505]">
        <InteractiveBackground />
        <Header />
        <AstrometryScrollbar />
        <SmoothScroll>
          <main className="relative z-10 flex-1 pt-16">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
